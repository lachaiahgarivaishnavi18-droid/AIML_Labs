import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { createRequire } from "node:module";

const require=createRequire(import.meta.url);
const origin=process.env.SITE_TEST_ORIGIN ?? "http://127.0.0.1:3225";
const chromePath=process.env.SITE_TEST_CHROME;
const failures=[];
const check=(condition,message)=>{ if(!condition) failures.push(message); };
const request=(path,options)=>fetch(new URL(path,origin),{signal:AbortSignal.timeout(18000),...options});
const publicPath=(value)=>!value.startsWith("/api/")&&!value.startsWith("/_next/")&&!value.startsWith("/admin");
const decode=(value)=>value.replaceAll("&amp;","&").replaceAll("&#x27;","'").replaceAll("&quot;",'"');
const sitemap=await request("/sitemap.xml").then(response=>response.text());
const robots=await request("/robots.txt").then(response=>response.text());
assert.match(robots,/Disallow: \/admin/);
assert.match(robots,/Sitemap: https:\/\//);
const paths=new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([,url])=>new URL(decode(url)).pathname));
assert(paths.size>50);
check(![...paths].some(path=>!publicPath(path)),"Sitemap exposes a private route");
const readiness = await request("/api/health");
check(readiness.ok && (await readiness.json()).status==="ok","Application readiness failed");
const admin=await request("/admin/login");
check(/noindex/.test(admin.headers.get("x-robots-tag")??""),"Admin missing noindex response header");
check(admin.headers.get("cache-control")?.includes("no-store"),"Admin missing no-store");
const missing=await request("/missing-aiml-audit-page");
check(missing.status===404 && (await missing.text()).includes("Page not found"),"Missing branded 404");
const titles=new Map(), descriptions=new Map(), documents=new Map(), assets=new Set(), anchors=[];
const canonicalOrigin=new URL([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)][0][1]).origin;
const localManifest=await readFile(".next/server/app-paths-manifest.json","utf8").then(JSON.parse);
for(const route of Object.keys(localManifest)){
  const path=route.replace(/\/page$/,"") || "/";
  if(publicPath(path)&&!path.includes("[")&&!path.startsWith("/_")&&route.endsWith("/page")) paths.add(path);
}
const blogSource=await readFile("data/blog.ts","utf8");
for(const [,slug] of blogSource.matchAll(/\bslug: "([a-z0-9-]+)"/g)) paths.add("/blog/"+slug);
paths.add("/support");
paths.add("/gallery");
const mainPagePaths=["/","/about","/services","/solutions","/industries","/projects","/technology-stack","/knowledge-hub","/careers","/contact"];
const alternateDestinations=new Set();
while([...paths].some(path=>!documents.has(path))){
  const pending=[...paths].filter(path=>!documents.has(path));
  for(let offset=0;offset<pending.length;offset+=8) await Promise.all(pending.slice(offset,offset+8).map(async path=>{
    const response=await request(path,{redirect:"manual",headers:{"User-Agent":"Googlebot"}});
    if([301,302,307,308].includes(response.status)){
      const location=response.headers.get("location");
      documents.set(path,null);
      if(location) {const target=new URL(location,origin); if(target.origin===origin) {paths.add(target.pathname);alternateDestinations.add(path);}}
      return;
    }
    const html=await response.text();
    documents.set(path,html);
    check(response.ok,`${response.status} ${path}`);
    if(!response.ok)return;
    check(response.headers.get("x-content-type-options")==="nosniff",`Missing nosniff ${path}`);
    check(response.headers.get("content-security-policy")?.includes("frame-ancestors 'none'"),`Missing CSP ${path}`);
    const title=html.match(/<title>([^<]+)<\/title>/)?.[1];
    const description=html.match(/<meta name="description" content="([^"]+)"/)?.[1];
    check(title&&!titles.has(title),`Missing or duplicate title ${path} ${titles.get(title)??""}`);
    check(description&&!descriptions.has(description),`Missing or duplicate description ${path} ${descriptions.get(description)??""}`);
    titles.set(title,path);descriptions.set(description,path);
    const canonical=html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    check(canonical && new URL(canonical).href===new URL(path,canonicalOrigin).href,`Incorrect canonical ${path} ${canonical}`);
    check(/property="og:title"/.test(html)&&/name="twitter:card"/.test(html),`Missing social metadata ${path}`);
    check((html.match(/<h1(?:\s|>)/g)??[]).length===1,`Expected one h1 on ${path}`);
    for(const [,encoded] of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)){
      const value=decode(encoded);
      const link=new URL(value,origin+path);
      if(link.origin!==origin || !publicPath(link.pathname))continue;
      if(/\.[a-z\d]{2,6}$/i.test(link.pathname)) assets.add(link.pathname);
      else paths.add(link.pathname);
      if(link.hash&&link.hash!=="#") anchors.push([path,link.pathname,decodeURIComponent(link.hash.slice(1))]);
    }
    for(const [,value] of html.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)){
      const url=new URL(decode(value),origin);
      if(url.origin===origin)assets.add(url.pathname+url.search);
    }
  }));
}
for(const [source,target,id] of anchors){
  const html=documents.get(target);
  if(html){
    const ids=new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(([,value])=>decode(value)));
    check(ids.has(id),`Broken anchor ${source} → ${target}#${id}`);
  }
}
const sectionCounts = [];
for (const path of mainPagePaths) {
  const content = documents.get(path)?.split("<main")[1]?.split("</main>")[0] ?? "";
  const sections = (content.match(/<section(?:\s|>)/g) ?? []).length;
  check(sections >= 8, `Expected at least 8 content sections at ${path}, found ${sections}`);
  sectionCounts.push(`${path}=${sections}`);
}
console.log("Main page section counts: "+sectionCounts.join(", "));
const images=[...assets];
for(let offset=0;offset<images.length;offset+=5)await Promise.all(images.slice(offset,offset+5).map(async path=>{
  const response=await request(path);
  check(response.ok,`Broken asset ${response.status} ${path}`);
  await response.arrayBuffer();
}));
console.log(`HTTP audit inspected ${documents.size} routes (${alternateDestinations.size} redirects), ${anchors.length} anchor references and ${assets.size} assets.`);

if(chromePath) {
  const axe=await readFile(require.resolve("axe-core/axe.min.js"),"utf8");
  const profile=await mkdtemp(join(tmpdir(),"aiml-site-audit-"));
  const chrome=spawn(chromePath,["--headless=new","--disable-gpu","--disable-extensions","--no-first-run",
    "--remote-debugging-port=0","--no-proxy-server","--remote-allow-origins=*",
    "--user-data-dir="+profile,origin],{windowsHide:true,stdio:["ignore","ignore","pipe"]});
  let endpoint="", socket;
  chrome.stderr.on("data",chunk=>{endpoint+=chunk.toString();});
  let spawnError;
  chrome.on("error",error=>{spawnError=error;});
  async function until(callback,info,ms=15000){
    const end=Date.now()+ms;
    while(Date.now()<end){
      if(spawnError)throw spawnError;
      try {const value=await callback();if(value)return value;}catch{}
      await delay(50);
    }
    throw Error("Timed out: "+info);
  }
  try {
    const port=await until(()=>endpoint.match(/DevTools listening on ws:\/\/127\.0\.0\.1:(\d+)/)?.[1],"Chrome");
    const tab=await until(async()=> (await fetch(`http://127.0.0.1:${port}/json/list`,{signal:AbortSignal.timeout(2000)}).then(r=>r.json())).find(t=>t.type==="page"),"Chrome tab");
    socket=new WebSocket(tab.webSocketDebuggerUrl);
    await Promise.race([new Promise((resolve,reject)=>{socket.onopen=resolve;socket.onerror=reject;}),
      delay(8000,undefined,{ref:false}).then(()=>{throw Error("Debugger connection timeout");})]);
    let id=0,currentPath="";
    const calls=new Map(),runtimeIssues=new Set();
    socket.onmessage=({data})=>{
      const packet=JSON.parse(data);
      if(packet.method==="Runtime.exceptionThrown")runtimeIssues.add(currentPath+" "+packet.params.exceptionDetails.text);
      if(packet.method==="Log.entryAdded"&&packet.params.entry.source==="security"&&packet.params.entry.level==="error")runtimeIssues.add(currentPath+" "+packet.params.entry.text);
      const callback=calls.get(packet.id);
      if (!callback) return;
      if (packet.error) callback.reject(Error(packet.error.message));
      else callback.resolve(packet.result);
    };
    const call=async(method,params={})=>{
      const key=++id;
      try{return await Promise.race([new Promise((resolve,reject)=>{
        calls.set(key,{resolve,reject});socket.send(JSON.stringify({id:key,method,params}));
      }),delay(12000,undefined,{ref:false}).then(()=>{throw Error("CDP timeout "+method);})]);}
      finally{calls.delete(key);}
    };
    const evaluate=async(expression,awaitPromise=false)=>{
      const value=await call("Runtime.evaluate",{expression,returnByValue:true,awaitPromise});
      if(value.exceptionDetails)throw Error(value.exceptionDetails.exception?.description??value.exceptionDetails.text);
      return value.result.value;
    };
    await call("Runtime.enable");
    await call("Log.enable");
    await call("Page.enable");
    await call("Page.addScriptToEvaluateOnNewDocument",{source:axe});
    await call("Emulation.setEmulatedMedia",{features:[{name:"prefers-reduced-motion",value:"reduce"}]});
    const widths=[320,375,390,768,1023,1024,1120,1280,1351,1366,1440,1920];
    const screenshotFolder=process.env.SITE_TEST_SCREENSHOTS;
    if (screenshotFolder) await mkdir(screenshotFolder,{recursive:true});
    const browserRoutes=process.env.SITE_TEST_NAVIGATION_ONLY==="true" ? [] : [...documents].filter(([path,html])=>html && (process.env.SITE_TEST_MAIN_ONLY!=="true" || mainPagePaths.includes(path))).map(([path])=>path);
    currentPath="/faqs";
    await call("Page.navigate",{url:origin+currentPath});
    await until(()=>evaluate('location.pathname==="/faqs" && document.readyState==="complete" && Boolean(document.querySelector("main summary"))'),"FAQ");
    const key=async(key,code)=> {
      for(const type of ["keyDown","keyUp"]) await call("Input.dispatchKeyEvent",{
        type,key,code:key,windowsVirtualKeyCode:code,nativeVirtualKeyCode:code,
        ...(type==="keyDown" && key==="Enter" ? {text:"\r",unmodifiedText:"\r"} : {}),
      });
    };
    const desktop='button[aria-controls="desktop-company"]';
    const mobile='button[aria-controls="mobile-navigation"]';
    const selector=(value)=>"document.querySelector("+JSON.stringify(value)+")";
    await call("Emulation.setDeviceMetricsOverride",{width:1440,height:900,deviceScaleFactor:1,mobile:false});
    await delay(350);
    await evaluate(selector(desktop)+".focus()");
    assert(await evaluate(selector(desktop)+"===document.activeElement"),"Desktop About could not receive focus");
    await key("Enter",13);
    await until(()=>evaluate(selector(desktop)+'.getAttribute("aria-expanded")==="true"'),"keyboard opening About",5000);
    await key("Tab",9);
    check(await evaluate('document.activeElement.closest("#desktop-company") !== null'),"Tab did not enter the desktop menu");
    await key("Escape",27);
    check(await evaluate(selector(desktop)+'===document.activeElement && '+selector(desktop)+'.getAttribute("aria-expanded")==="false"'),"Escape did not close About and restore focus");
    const menuIds=["company","services","solutions","industries","projects","technologies","resources","careers","contact"];
    const menuLinks=new Set();
    for(const id of menuIds) {
      const trigger='button[aria-controls="desktop-'+id+'"]';
      const center=await evaluate(selector(trigger)+'.getBoundingClientRect().toJSON()');
      await call("Input.dispatchMouseEvent",{type:"mouseMoved",x:center.x+center.width/2,y:center.y+center.height/2});
      await until(()=>evaluate(selector(trigger)+'.getAttribute("aria-expanded")==="true"'),"hover "+id,5000);
      await evaluate(selector(trigger)+".click()");
      await call("Input.dispatchMouseEvent",{type:"mouseMoved",x:3,y:110});
      check(await evaluate(selector(trigger)+'.getAttribute("aria-expanded")==="true"'),"Click did not pin "+id);
      const panel=await evaluate(selector("#desktop-"+id)+'?.querySelector(".primary-panel")?.getBoundingClientRect().toJSON()');
      check(panel?.left>=0&&panel?.right<=1440,"Dropdown clipping "+id);
      const links=await evaluate(`[...document.querySelectorAll("#desktop-${id} a")].map(link=>link.getAttribute("href"))`);
      links.forEach(href=>menuLinks.add(href));
      await call("Input.dispatchMouseEvent",{type:"mousePressed",button:"left",clickCount:1,x:3,y:110});
      await call("Input.dispatchMouseEvent",{type:"mouseReleased",button:"left",clickCount:1,x:3,y:110});
      await until(()=>evaluate(selector(trigger)+'.getAttribute("aria-expanded")==="false"'),"outside click "+id,5000);
    }
    console.log(`Checked nine desktop dropdowns and ${menuLinks.size} unique menu links.`);
    for (const href of menuLinks) {
      const url=new URL(href,origin);
      const response=await request(url.pathname+url.search,{headers:{"User-Agent":"Googlebot"}});
      check(response.ok,"Broken menu destination "+href);
      const html=await response.text();
      if(url.hash)check(html.includes('id="'+url.hash.slice(1)+'"'),"Broken menu anchor "+href);
      if(url.searchParams.has("category"))check(html.includes('aria-pressed="true" aria-controls="project-results"'),"Missing project category "+href);
    }
    await evaluate('document.querySelector("main summary").focus()');
    await key("Enter",13);
    check(await evaluate('document.querySelector("main summary").parentElement.open'),"FAQ did not expand using Enter");
    await call("Emulation.setDeviceMetricsOverride",{width:390,height:900,deviceScaleFactor:1,mobile:true});
    await evaluate(selector(mobile)+".click()");
    await until(()=>evaluate(selector(mobile)+'.getAttribute("aria-expanded")==="true"'),"mobile navigation open",5000);
    await until(()=>evaluate('Boolean(document.querySelector(\'button[aria-controls="mobile-resources"]\'))'),"mobile navigation sections",5000);
    for(const id of menuIds) {
      const button='button[aria-controls="mobile-'+id+'"]';
      await evaluate(selector(button)+".click()");
      await until(()=>evaluate(selector(button)+'.getAttribute("aria-expanded")==="true" && Boolean('+selector("#mobile-"+id+" a")+')'),"mobile disclosure "+id,5000);
      await evaluate(selector(button)+".click()");
      await until(()=>evaluate(selector(button)+'.getAttribute("aria-expanded")==="false"'),"mobile disclosure close "+id,5000);
    }
    await evaluate(selector('button[aria-controls="mobile-resources"]')+".click()");
    await until(()=>evaluate('Boolean(document.querySelector(\'#mobile-resources a[href="/blog"]\'))'),"mobile category links",5000);
    await evaluate(selector('#mobile-resources a[href="/blog"]')+".click()");
    await until(()=>evaluate('location.pathname==="/blog" && '+selector(mobile)+'.getAttribute("aria-expanded")==="false"'),"mobile link and menu dismissal",5000);
    for (const [path,search,results,filter] of [
      ["/blog","#resource-search","#resource-results","Artificial Intelligence"],
      ["/knowledge-hub","#resource-search","#resource-results",null],
      ["/projects","input[aria-controls=project-results]","#project-results",null],
    ]) {
      currentPath=path;
      await call("Page.navigate",{url:origin+path});
      await until(()=>evaluate(`location.pathname===${JSON.stringify(path)} && document.readyState==="complete" && Boolean(${selector(search)})`),path+" search");
      await delay(300);
      const before=await evaluate(selector(results)+'?.querySelectorAll("ul > li").length');
      assert(before>0,path+" initial results");
      if(path==="/blog"){
        await evaluate('[...document.querySelectorAll("button")].find(button=>button.textContent.trim()==="Load More").click()');
        await until(()=>evaluate(selector(results)+`?.querySelectorAll("ul > li").length>${before}`),path+" load more",5000);
      }
      if(filter){
        await evaluate(`[...document.querySelectorAll("button[aria-controls=resource-results]")].find(button=>button.textContent.trim()===${JSON.stringify(filter)}).click()`);
        await until(()=>evaluate(selector(results)+`?.querySelectorAll("ul > li").length<${before}`),path+" category filter",5000);
      }
      await evaluate(`(() => {
        const input=${selector(search)};
        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value").set.call(input,"zzznomatchxyz");
        input.dispatchEvent(new Event("input",{bubbles:true}));
      })()`);
      await until(()=>evaluate(selector(results)+'?.textContent.includes("match your filters")'),path+" empty state",5000);
      await evaluate('[...document.querySelectorAll("button")].find(button=>button.textContent.trim()==="Reset Filters").click()');
      await until(()=>evaluate(selector(results)+'?.querySelectorAll("ul > li").length>0'),path+" reset",5000);
    }
    currentPath="/technology-stack";
    await call("Page.navigate",{url:origin+currentPath});
    await until(()=>evaluate('location.pathname==="/technology-stack" && document.readyState==="complete"'),"Technology stack");
    await delay(300);
    await evaluate('document.querySelector("button[aria-controls=technology-results][aria-pressed=false]").click()');
    await until(()=>evaluate('document.querySelector("#technology-results").children.length===1'),"Technology filter",5000);
    console.log("Passed: desktop and mobile navigation, keyboard FAQ, project and resource search, blog pagination, and technology filtering.");
    for(const [index,path] of browserRoutes.entries()){
      currentPath=path;
      await call("Page.navigate",{url:origin+path});
      await until(()=>evaluate(`location.pathname===${JSON.stringify(path)} && document.readyState!=="loading" && !!document.querySelector("h1")`),path);
      for(const width of widths){
        await call("Emulation.setDeviceMetricsOverride",{width,height:900,deviceScaleFactor:1,mobile:false});
        const overflow=await evaluate("document.documentElement.scrollWidth - window.innerWidth");
        check(overflow<=1,`Overflow ${overflow}px, ${width}px ${path}`);
        const navigation=await evaluate(`(() => {
          const desktop=document.querySelector(".primary-desktop");
          const mobile=document.querySelector(".primary-mobile");
          const items=[...desktop.querySelectorAll(".primary-nav-item")].map(item=>item.getBoundingClientRect());
          const buttons=[...desktop.querySelectorAll(".primary-trigger")];
          const shown=element=>getComputedStyle(element).display!=="none";
          const copy=document.querySelector(".premium-hero-copy")?.getBoundingClientRect();
          const art=document.querySelector(".premium-hero-image")?.getBoundingClientRect();
          return {desktop:shown(desktop),mobile:shown(mobile),labels:buttons.map(button=>button.textContent.trim()),chevrons:buttons.every(button=>button.querySelector("svg")),height:desktop.closest("header").getBoundingClientRect().height,oneRow:items.length===9&&items.every(item=>item.top===items[0].top),
            itemsFit:items.every(item=>item.left>=0&&item.right<=document.documentElement.clientWidth),
            stacked:!!copy&&!!art&&art.top>=copy.bottom,sideBySide:!!copy&&!!art&&art.left>=copy.right};
        })()`);
        check(navigation.desktop===(width>=1024)&&navigation.mobile===(width<1024),`Wrong navigation at ${width}px ${path}`);
        if(width>=1024)check(navigation.oneRow&&navigation.itemsFit,`Desktop navigation does not fit at ${width}px ${path}`);
        if(path==="/"&&width>=1024) {
          check(navigation.labels.join("|")==="About|Services|Solutions|Industries|Projects|Technologies|Resources|Careers|Contact Us"&&navigation.chevrons,`Desktop menu labels or chevrons differ at ${width}px`);
          check(navigation.height>=79&&navigation.height<=82,`Unexpected header height at ${width}px`);
        }
        if(path==="/"&&width>=1024)check(navigation.sideBySide,`Hero columns overlap at ${width}px`);
        if(path==="/"&&width<=375)check(navigation.stacked,`Hero is not stacked at ${width}px`);
        if(screenshotFolder && (mainPagePaths.includes(path) || path==="/blog") && [375,1024,1280,1366,1440].includes(width)) {
          await evaluate("document.fonts.ready",true);
          const capture=await call("Page.captureScreenshot",{format:"jpeg",quality:80});
          await writeFile(join(screenshotFolder,(path.slice(1)||"home")+"-"+width+".jpg"),Buffer.from(capture.data,"base64"));
        }
      }
      const result=await evaluate('axe.run(document, {runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21a","wcag21aa","wcag22aa"]}}).then(result=>result.violations.map(({id,nodes})=>({id,targets:nodes.map(node=>node.target.join(" "))})))',true);
      result.forEach(({id,targets})=>failures.push(`Axe ${path} ${id} ${targets.join(", ")}`));
      if(index%20===0)console.log(`Browser audited ${index+1}/${browserRoutes.length}`);
    }
    runtimeIssues.forEach(issue=>failures.push("Browser "+issue));
    if(browserRoutes.length) console.log(`Chrome measured ${browserRoutes.length} pages at ${widths.join(", ")} px and ran axe WCAG checks.`);
  } finally {
    socket?.close();
    chrome.kill();
    await delay(500);
    await rm(profile,{recursive:true,force:true,maxRetries:3,retryDelay:100}).catch(()=>{});
  }
}
if(failures.length){
  console.error(failures.join("\n"));
  process.exitCode=1;
} else console.log("Passed: website route, metadata, internal link, asset, and security-header checks.");
