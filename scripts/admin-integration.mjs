import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
const exec = promisify(execFile);
import { randomBytes } from "node:crypto";
import sharp from "sharp";
import { PGlite } from "@electric-sql/pglite";
import { PGLiteSocketServer } from "@electric-sql/pglite-socket";

export async function adminFixture(origin, host) {
  const db = await PGlite.create();
  const socket = new PGLiteSocketServer({db,host,port:0,maxConnections:16});
  await socket.start();
  const env = {DATABASE_URL:`postgresql://postgres@${socket.getServerConn()}/postgres`,ADMIN_ORIGIN:origin};
  const password = randomBytes(20).toString("base64url");
  const run = (command, extra={}) => exec(process.execPath,["scripts/admin-db.mjs",command],{env:{...process.env,...env,...extra}});
  try {
    await run("migrate");
    await run("migrate");
    for (const role of ["admin","editor","staff"]) {
      await run("create-user",{ADMIN_BOOTSTRAP_EMAIL:`${role}@example.test`,ADMIN_BOOTSTRAP_PASSWORD:password,ADMIN_BOOTSTRAP_ROLE:role});
    }
  } catch (error) {
    await socket.stop();
    await db.close();
    throw error;
  }
  return {env,db,password,close:async()=>{await socket.stop();await db.close();}};
}

export async function verifyAdmin(origin, fixture) {
  const {db,password}=fixture;
  console.log("Checking protected routes and administrator access…");
  const get=(path,cookie)=>fetch(origin+path,{redirect:"manual",signal:AbortSignal.timeout(15000),headers:cookie ? {Cookie:cookie} : {}});
  async function post(action,fields,cookie,requestOrigin=origin) {
    const body=new FormData();
    for(const [field,value] of Object.entries(fields)) body.set(field,value);
    return fetch(origin+"/api/admin/"+action,{method:"POST",body,redirect:"manual",signal:AbortSignal.timeout(15000),
      headers:{Origin:requestOrigin,...(cookie ? {Cookie:cookie} : {})}});
  }
  const sections=["projects","services","blog","industries","training","internships","careers"];
  const paths=["dashboard",...sections,"enquiries","settings"];
  for(const path of paths) {
    const response=await get("/admin/"+path);
    assert.equal(response.status,307,path);
    assert.equal(response.headers.get("location"),"/admin/login",path);
  }
  assert.equal((await post("content",{})).status,401);
  assert.equal((await post("login",{},null,"https://example.test")).status,403);
  assert.equal((await post("login",{email:"admin@example.test",password:"bad"})).headers.get("location"),"/admin/login?notice=invalid");
  async function signIn(role) {
    const response=await post("login",{email:role+"@example.test",password});
    assert.equal(response.headers.get("location"),"/admin/dashboard");
    const cookie=response.headers.get("set-cookie");
    assert.match(cookie,/HttpOnly; SameSite=Strict/);
    return cookie.split(";")[0];
  }
  const cookie=await signIn("admin");
  const editor=await signIn("editor");
  const staff=await signIn("staff");
  const pages=new Map();
  for(const path of paths) {
    const response=await get("/admin/"+path,cookie);
    assert.equal(response.status,200,path);
    pages.set(path,await response.text());
  }
  assert.match(pages.get("dashboard"),/Recent submissions/);
  const counts=(await db.query("SELECT kind,count(*)::int n FROM aiml_cms.enquiries GROUP BY kind")).rows;
  for(const kind of ["contact","quote","internship-application","career-application"]) assert(counts.some(row=>row.kind===kind && row.n>0),kind);
  const total=counts.reduce((sum,row)=>sum+row.n,0);
  assert(pages.get("dashboard").includes(`<dt>Total enquiries</dt><dd>${total}</dd>`));
  const csrf=(html)=>html.match(/name="_csrf" value="([^"]+)"/)?.[1] ?? html.match(/value="([^"]+)" name="_csrf"/)?.[1];
  const token=csrf(pages.get("settings"));
  assert(token);
  assert.equal((await get("/admin/enquiries",editor)).status,307);
  assert.equal((await get("/admin/projects",staff)).status,307);
  assert.equal((await post("export",{},editor)).status,403);
  assert.equal((await post("content",{},staff)).status,403);
  assert.equal((await post("content",{},cookie)).status,403);
  const photo=await sharp({create:{width:32,height:32,channels:3,background:"#2563eb"}}).png().toBuffer();
  const rejected=await post("upload",{_csrf:token,label:"Invalid",file:new File(["invalid"],"invalid.png",{type:"image/png"})},cookie);
  assert.match(rejected.headers.get("location"),/notice=image$/);
  const uploaded=await post("upload",{_csrf:token,label:"Integration image",file:new File([photo],"test.png",{type:"image/png"})},cookie);
  assert.match(uploaded.headers.get("location"),/notice=saved$/);
  const image=(await db.query("SELECT id FROM aiml_cms.media")).rows[0].id;
  assert.equal((await get("/api/cms-media/"+image)).status,404);
  assert.equal((await get("/api/cms-media/"+image,cookie)).headers.get("content-type"),"image/jpeg");
  for(const section of sections) {
    console.log("Checking CMS section " + section);
    const route=`/${section}/integration-cms`;
    const form={_csrf:token,kind:section,slug:"integration-cms",version:"0",newEntry:"true",title:"Integration CMS content",
      summary:"Integration CMS summary",body:"Integration CMS body",category:"Integration",mediaId:image,imageAlt:"Blue sample"};
    const create=await post("content",{...form,operation:"save"},cookie);
    assert.equal(create.headers.get("location"),"/admin/"+section+"?notice=saved",section);
    assert.equal((await get(route)).status,404);
    assert(!(await get("/sitemap.xml").then(response=>response.text())).includes(route+"</loc>"));
    const change={...form,newEntry:"",version:"1"};
    assert.match((await post("content",{...change,operation:"publish"},cookie)).headers.get("location"),/notice=saved$/);
    const publishedHtml = await get(route).then(result=>result.text());
    assert.match(publishedHtml,/Integration CMS body/,section);
    assert(publishedHtml.includes(route + '"'));
    assert((await get("/sitemap.xml").then(response=>response.text())).includes(route+"</loc>"));
    assert.match(await get("/"+section).then(result=>result.text()),/integration-cms/,section);
    assert.equal((await get("/api/cms-media/"+image)).status,200);
    assert.match((await post("content",{...change,version:"2",body:"Unpublished revision",operation:"save"},cookie)).headers.get("location"),/notice=saved$/);
    assert.doesNotMatch(await get(route).then(result=>result.text()),/Unpublished revision/);
    assert.match((await post("content",{...change,version:"3",operation:"unpublish"},cookie)).headers.get("location"),/notice=saved$/);
    assert.equal((await get(route)).status,404);
    assert.equal((await get("/api/cms-media/"+image)).status,404);
    assert.match((await post("content",{...change,version:"4",operation:"delete"},cookie)).headers.get("location"),/notice=saved$/);
  }
  assert.equal((await db.query("SELECT count(*)::int n FROM aiml_cms.content")).rows[0].n,0);
  assert.equal((await post("delete-media",{_csrf:token,id:image},cookie)).status,303);
  assert.equal((await get("/api/cms-media/"+image,cookie)).status,404);

  console.log("Checking stored enquiries and audit records…");
  const submission=(await db.query("SELECT id,version FROM aiml_cms.enquiries WHERE kind='contact' AND delivery='sent' LIMIT 1")).rows[0];
  assert(submission);
  assert.match(await get("/admin/enquiries?kind=contact&q=visitor",cookie).then(result=>result.text()),/Test Visitor/);
  assert.match(await get("/admin/enquiries/"+submission.id,cookie).then(result=>result.text()),/visitor@example.test/);
  const edit=await post("enquiry",{_csrf:token,id:submission.id,version:String(submission.version),status:"Contacted",note:"Test note"},cookie);
  assert.match(edit.headers.get("location"),/notice=saved$/);
  assert.match(await get("/admin/enquiries/"+submission.id,cookie).then(result=>result.text()),/Test note/);
  const summary=await post("export",{_csrf:token,status:"Contacted",kind:"contact"},cookie);
  assert.match(summary.headers.get("content-type"),/text\/csv/);
  assert.match(await summary.text(),/visitor@example.test/);
  assert((await db.query("SELECT count(*)::int n FROM aiml_cms.audit")).rows[0].n>30);
  const logout=await post("logout",{_csrf:token},cookie);
  assert.match(logout.headers.get("set-cookie"),/Max-Age=0/);
  assert.equal((await get("/admin/dashboard",cookie)).status,307);

  for(let attempt=0;attempt<9;attempt++) {
    const response=await post("login",{email:"limit@example.test",password:"invalid"});
    assert.equal(response.headers.get("location"),"/admin/login?notice="+(attempt===8 ? "limited" : "invalid"));
  }
  if (process.env.ADMIN_TEST_CHROME) {
    const {verifyAdminBrowser}=await import("./admin-browser.mjs");
    await verifyAdminBrowser(origin,password,process.env.ADMIN_TEST_CHROME);
  }
  console.log("Passed: migrations and provisioning, authentication and logout, roles, protected routes, CSRF, all CMS sections, draft isolation, image handling, enquiry search, status, notes, export, audit, and login limits.");
}
