import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { setTimeout as delay } from "node:timers/promises";

export async function verifyAdminBrowser(origin, password, chromePath) {
  console.log("Starting Chrome verification…");
  const profile=await mkdtemp(join(tmpdir(),"aiml-admin-browser-"));
  const chrome=spawn(chromePath,["--headless=new","--disable-gpu","--disable-extensions","--no-first-run",
    "--remote-debugging-port=0","--remote-allow-origins=*","--no-proxy-server",`--user-data-dir=${profile}`,origin+"/admin/login"],{windowsHide:true,stdio:["ignore","ignore","pipe"]});
  let endpoint="", socket;
  chrome.stderr.on("data",buffer=>{endpoint+=buffer.toString();});
  const closed=new Promise(resolve=>{chrome.on("exit",resolve);chrome.on("error",resolve);});
  async function until(callback,message) {
    const end=Date.now()+15000;
    while(Date.now()<end) {
      try { const value=await callback(); if(value) return value; } catch {}
      await delay(75);
    }
    throw Error(message);
  }
  try {
    const port=await until(()=>endpoint.match(/DevTools listening on ws:\/\/127\.0\.0\.1:(\d+)/)?.[1],"Chrome did not start");
    console.log("Connected to Chrome debugging port.");
    const page=await until(async()=>(await fetch(`http://127.0.0.1:${port}/json/list`,{signal:AbortSignal.timeout(1500)}).then(r=>r.json())).find(target=>target.type==="page"),"Chrome tab missing");
    socket=new WebSocket(page.webSocketDebuggerUrl);
    await Promise.race([
      new Promise((resolve,reject)=>{socket.onopen=resolve;socket.onerror=reject;}),
      delay(10000,undefined,{ref:false}).then(()=>{throw Error("Chrome debugger connection timed out");}),
    ]);
    let id=0;
    const pending=new Map();
    socket.onmessage=({data})=>{
      const reply=JSON.parse(data);
      const completion=pending.get(reply.id);
      if (!completion) return;
      if(reply.error) completion.reject(Error(reply.error.message)); else completion.resolve(reply.result);
    };
    async function call(method,params={}) {
      const key=++id;
      try {
        return await Promise.race([new Promise((resolve,reject)=>{
          pending.set(key,{resolve,reject});socket.send(JSON.stringify({id:key,method,params}));
        }),delay(10000,undefined,{ref:false}).then(()=>{throw Error("Browser command timed out: "+method);})]);
      } finally { pending.delete(key); }
    }
    async function evaluate(expression) {
      const value=await call("Runtime.evaluate",{expression,returnByValue:true});
      if(value.exceptionDetails) throw Error("Browser evaluation failed");
      return value.result.value;
    }
    console.log("Chrome tab ready.");

    await until(()=>evaluate('Boolean(document.querySelector("input[name=password]"))'),"Sign-in form missing");
    await evaluate(`(() => {
      document.querySelector("input[name=email]").value = "admin@example.test";
      document.querySelector("input[name=password]").value = ${JSON.stringify(password)};
      document.querySelector("form").requestSubmit();
    })()`);
    await until(()=>evaluate('location.pathname==="/admin/dashboard" && document.body.innerText.includes("Recent submissions")'),"Browser sign-in failed");
    for(const width of [1440,390,320]) {
      await call("Emulation.setDeviceMetricsOverride",{width,height:900,deviceScaleFactor:1,mobile:width<500});
      assert(await evaluate("document.documentElement.scrollWidth <= window.innerWidth"),`Dashboard overflows at ${width}px`);
    }
    await evaluate('document.querySelector("form[action=\'/api/admin/logout\']").requestSubmit()');
    await until(()=>evaluate('location.pathname==="/admin/login"'),"Browser sign-out failed");
    console.log("Passed: Chrome sign-in, dashboard at 1440, 390, and 320 px, and sign-out.");
  } finally {
    socket?.close();
    chrome.kill();
    await Promise.race([closed,delay(1500)]);
    console.log("Closing Chrome verification.");
    await rm(profile,{recursive:true,force:true,maxRetries:3,retryDelay:100}).catch(()=>{});
  }
}
