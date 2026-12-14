import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { randomUUID } from "node:crypto";
import { createServer } from "node:net";
import { once } from "node:events";
import { setTimeout as delay } from "node:timers/promises";
import sharp from "sharp";

const host = "127.0.0.1";
const port = Number(process.env.ENQUIRY_TEST_PORT ?? 3198);
const adminMode = process.argv.includes("--admin");
const origin = `http://${host}:${port}`;
const admin = adminMode ? await import("./admin-integration.mjs") : null;
const fixture = admin ? await admin.adminFixture(origin,host) : null;
const deliveries = [];
let rejectMessage = false;
const sockets = new Set();

// This sink accepts local SMTP only and never forwards messages.
const sink = createServer((socket) => {
  sockets.add(socket);
  socket.on("close", () => sockets.delete(socket));
  socket.on("error", () => socket.destroy());
  socket.write("220 local SMTP test sink\r\n");
  socket.setEncoding("utf8");
  let pending = "";
  let collecting = false;
  let message = [];
  let recipient = "";
  socket.on("data", (data) => {
    pending += data;
    const lines = pending.split("\r\n");
    pending = lines.pop();
    for (const line of lines) {
      if (collecting) {
        if (line === ".") {
          collecting = false;
          const rejected = rejectMessage;
          rejectMessage = false;
          if (!rejected) deliveries.push({ recipient, message: message.join("\r\n") });
          setTimeout(() => {
            if (!socket.destroyed) socket.write(rejected ? "554 Rejected by test sink\r\n" : "250 Accepted by test sink\r\n");
          }, 100);
        } else {
          message.push(line.startsWith("..") ? line.slice(1) : line);
        }
      } else if (line.startsWith("EHLO") || line.startsWith("HELO")) {
        socket.write("250 localhost\r\n");
      } else if (line.startsWith("MAIL FROM:")) {
        socket.write("250 Sender OK\r\n");
      } else if (line.startsWith("RCPT TO:")) {
        recipient = line;
        socket.write("250 Recipient OK\r\n");
      } else if (line === "DATA") {
        message = [];
        collecting = true;
        socket.write("354 End with a dot\r\n");
      } else if (line === "QUIT") {
        socket.end("221 Bye\r\n");
      } else {
        socket.write("502 Not implemented\r\n");
      }
    }
  });
});

sink.listen(0, host);
await once(sink, "listening");

const server = spawn(process.execPath, [
  "node_modules/next/dist/bin/next", "start", "--hostname", host, "--port", String(port),
], {
  windowsHide: true,
  stdio: ["ignore", "pipe", "pipe"],
  env: {
    ...process.env,
    DATABASE_URL: "",
    REQUIRE_CMS_DATABASE: fixture ? "true" : "false",
    ...fixture?.env,
    ENQUIRY_ORIGIN: origin,
    ENQUIRY_TRUSTED_IP_HEADER: "",
    SMTP_LOCAL_TEST: "1", SMTP_HOST: host, SMTP_PORT: String(sink.address().port),
    SMTP_USER: "", SMTP_PASSWORD: "", SMTP_FROM: "site@example.test",
    CONTACT_EMAIL: "contact@example.test", BUSINESS_EMAIL: "business@example.test", HR_EMAIL: "hr@example.test",
  },
});
let output = "";
const append = (chunk) => { output = (output + chunk.toString()).slice(-5000); };
server.stdout.on("data", append);
server.stderr.on("data", append);

const contact = {
  fullName: "Test Visitor", email: "visitor@example.test", phone: "+91 7000000000",
  enquiryType: "Business Enquiry", subject: "Integration test", message: "<script>test text</script>",
};
const quote = {
  fullName: "Test Visitor", email: "visitor@example.test", phone: "+91 7000000000",
  service: "Data Analytics", title: "Synthetic project", description: "A test request", contactMethod: "Email", consent: "on",
};

function form(values) {
  const result = new FormData();
  for (const [key, value] of Object.entries(values)) result.set(key, value);
  return result;
}

async function post(kind, values, options = {}) {
  const result = await fetch(`${origin}/api/${kind}`, {
    method: "POST",
    body: options.body ?? form(values),
    headers: {
      Origin: options.origin ?? origin,
      "Idempotency-Key": options.id ?? randomUUID(),
      ...options.headers,
    },
  });
  return { status: result.status, body: await result.json(), headers: result.headers };
}

try {
  let ready = false;
  for (let index = 0; index < 90; index++) {
    if (server.exitCode !== null) break;
    if (output.includes("Ready in") || output.includes("Ready after")) {
      ready = await fetch(origin + "/contact").then((result) => result.ok).catch(() => false);
      if (ready) break;
    }
    await delay(250);
  }
  assert(ready, `Production test server did not start:\n${output}`);
  const health = await fetch(origin + "/api/health");
  assert.equal(health.status, 200);
  assert.deepEqual(await health.json(), {status:"ok"});

  assert.equal((await post("contact", {}, { origin: "https://other.example.test" })).status, 403);
  assert.equal((await post("contact", {}, { body: "x", headers: { "Content-Type": "application/json" } })).status, 415);
  assert.equal((await post("contact", {}, { body: "x", headers: { "Content-Type": "multipart/form-data; boundary=sample" } })).status, 400);
  assert.equal((await post("contact", { ...contact, unexpected: "value" })).status, 400);
  const payload = form(contact);
  payload.append("email", "duplicate@example.test");
  assert.equal((await post("contact", {}, { body: payload })).status, 422);
  const invalid = await post("contact", { email: "invalid@", phone: "123", message: "" });
  assert.equal(invalid.status, 422);
  for (const key of ["fullName", "email", "phone", "subject", "message", "enquiryType"]) assert(invalid.body.errors[key], key);
  const noConsent = await post("quote", { ...quote, consent: "" });
  assert.equal(noConsent.status, 422);
  assert(noConsent.body.errors.consent);
  assert.equal((await post("quote", { ...quote, attachment: new File(["PDF"], "brief.pdf", { type: "application/pdf" }) })).status, 422);
  assert.equal((await post("quote", { ...quote, attachment: new File(["fake"], "brief.png", { type: "image/png" }) })).status, 422);
  assert.equal((await post("quote", { ...quote, attachment: new File([Buffer.alloc(3 * 1024 * 1024 + 1)], "large.png", { type: "image/png" }) })).status, 422);
  assert.equal((await post("quote", { ...quote, attachment: new File([Buffer.alloc(4 * 1024 * 1024)], "huge.png", { type: "image/png" }) })).status, 413);
  assert.equal(deliveries.length, 0);

  const id = randomUUID();
  const duplicate = await Promise.all([post("contact", contact, { id }), post("contact", contact, { id })]);
  assert(duplicate.some(({ status }) => status === 200));
  assert(duplicate.every(({ status }) => status === 200 || status === 409));
  assert.equal((await post("contact", contact, { id })).status, 200);
  assert.equal(deliveries.length, 1);
  assert.match(deliveries[0].recipient, /contact@example\.test/);
  assert.match(deliveries[0].message, /Reply-To: visitor@example\.test/i);
  const decodedMessage = deliveries[0].message.replace(/=\r\n/g, "").replace(/=([\dA-F]{2})/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
  assert.match(decodedMessage, /&lt;script&gt;test text&lt;\/script&gt;/);

  assert.equal((await post("contact", { ...contact, enquiryType: "Career Enquiry" })).status, 200);
  assert.match(deliveries[1].recipient, /hr@example\.test/);

  const image = await sharp({ create: { width: 6, height: 6, channels: 3, background: "navy" } }).png().toBuffer();
  const accepted = await post("quote", { ...quote, attachment: new File([image], "sample.png", { type: "image/png" }) });
  assert.equal(accepted.status, 200);
  assert.equal(accepted.body.ok, true);
  assert.match(deliveries[2].recipient, /business@example\.test/);
  assert.match(deliveries[2].message, /image\/jpeg/);
  assert.match(deliveries[2].message, /project-attachment\.jpg/);

  rejectMessage = true;
  const retryId = randomUUID();
  const refused = await post("contact", contact, { id: retryId });
  assert.equal(refused.status, 502);
  assert.equal(refused.body.ok, false);
  assert.equal(deliveries.length, 3);
  assert.equal((await post("contact", contact, { id: retryId })).status, 200);
  assert.equal(deliveries.length, 4);

  const learner = {
    fullName: "Synthetic Learner", email: "learner@example.test", phone: "+91 7000000000", consent: "on",
  };
  const training = { ...learner, topic: "Python Programming", message: "Test training enquiry" };
  const workshop = { ...learner, topic: "Machine Learning Fundamentals", message: "Test workshop enquiry" };
  const internship = {
    ...learner, institution: "Test College", degree: "Computer Science", studyYear: "Year 3",
    domain: "Machine Learning", skills: "Python and testing", introduction: "Synthetic internship profile",
  };
  const career = {
    ...learner, position: "Future engineering roles", experience: "Student or recent graduate",
    skills: "TypeScript", linkedin: "https://www.linkedin.com/in/test-profile", portfolio: "https://example.test/portfolio",
  };
  const resume = new File(["Synthetic UTF-8 resume.\nTechnical skills: Python."], "profile.txt", { type: "text/plain" });
  assert.equal((await post("training-enquiry", { ...training, topic: "Unlisted" })).status, 422);
  assert.equal((await post("workshop-enquiry", { ...workshop, consent: "" })).status, 422);
  const noResume = await post("internship-application", internship);
  assert.equal(noResume.status, 422);
  assert(noResume.body.errors.attachment);
  assert.equal((await post("career-application", { ...career, portfolio: "javascript:alert(1)", attachment: resume })).status, 422);
  assert.equal((await post("career-application", { ...career, attachment: new File(["%PDF-test"], "resume.txt", { type: "text/plain" }) })).status, 422);
  assert.equal((await post("internship-application", { ...internship, attachment: new File([Buffer.from([255, 0, 255])], "resume.txt", { type: "text/plain" }) })).status, 422);
  assert.equal((await post("career-application", { ...career, attachment: new File([Buffer.alloc(256 * 1024 + 1, 65)], "resume.txt", { type: "text/plain" }) })).status, 422);

  const learningSubmissions = [
    ["training-enquiry", training, "New training enquiry"],
    ["workshop-enquiry", workshop, "New workshop enquiry"],
    ["internship-application", { ...internship, attachment: resume }, "New internship profile"],
    ["career-application", { ...career, attachment: resume }, "New career profile"],
  ];
  for (const [kind, fields, subject] of learningSubmissions) {
    const key = randomUUID();
    const before = deliveries.length;
    assert.equal((await post(kind, fields, { id: key })).status, 200, kind);
    assert.equal((await post(kind, fields, { id: key })).status, 200, kind);
    assert.equal(deliveries.length, before + 1);
    const received = deliveries.at(-1);
    assert.match(received.recipient, /hr@example\.test/);
    assert(received.message.includes(subject));
    if (fields.attachment) assert.match(received.message, /filename=resume\.txt|filename="resume\.txt"/);
  }
  const learningRoutes = ["/training", "/internships", "/careers", "/student-projects", "/workshops", "/placement-assistance"];
  const trainingPage = await fetch(origin + "/training").then((response) => response.text());
  const programs = [...new Set([...trainingPage.matchAll(/href="(\/training\/[a-z-]+)"/g)].map((match) => match[1]))];
  assert.equal(programs.length, 10);
  for (const path of [...learningRoutes, ...programs]) {
    const response = await fetch(origin + path);
    assert.equal(response.status, 200, path);
    assert.match(await response.text(), /<title>[^<]+AIML Labs<\/title>/, path);
  }
  assert.equal((await fetch(origin + "/training/unknown-program")).status, 404);
  assert.equal((await fetch(origin + "/training-programs", { redirect: "manual" })).status, 308);


  const businessContact = {
    fullName: "Local Business Tester", company: "Example Organization", email: "business-visitor@example.test",
    phone: "+91 7000000000", website: "https://example.test", consent: "on",
  };
  const partnership = {
    ...businessContact, partnershipType: "Technology Collaboration", message: "Synthetic collaboration enquiry.",
  };
  const business = {
    ...businessContact, serviceInterest: "Data Engineering or Analytics", engagementModel: "Consulting Engagement",
    requirements: "Synthetic analytics project requirements.",
  };
  const proposal = {
    ...businessContact, services: "Data engineering and software development", scope: "Synthetic project scope.",
  };
  const businessBefore = deliveries.length;
  assert.equal((await post("partnership-enquiry", { ...partnership, website: "http://example.test" })).status, 422);
  assert.equal((await post("partnership-enquiry", { ...partnership, partnershipType: "Unlisted" })).status, 422);
  assert.equal((await post("business-enquiry", { ...business, consent: "" })).status, 422);
  assert.equal((await post("business-enquiry", { ...business, serviceInterest: "Unlisted" })).status, 422);
  assert.equal((await post("proposal-request", { ...proposal, scope: "" })).status, 422);
  assert.equal((await post("proposal-request", { ...proposal, budget: "Free" })).status, 422);
  assert.equal((await post("proposal-request", { ...proposal, attachment: resume })).status, 400);
  assert.equal(deliveries.length, businessBefore);

  for (const [kind, values, title] of [
    ["partnership-enquiry", partnership, "New partnership enquiry"],
    ["business-enquiry", business, "New business enquiry"],
    ["proposal-request", proposal, "New proposal request"],
  ]) {
    const key = randomUUID();
    const before = deliveries.length;
    assert.equal((await post(kind, values, { id: key })).status, 200, kind);
    assert.equal((await post(kind, values, { id: key })).status, 200, kind);
    assert.equal(deliveries.length, before + 1);
    assert.match(deliveries.at(-1).recipient, /business@example\.test/);
    assert.match(deliveries.at(-1).message, /Reply-To: business-visitor@example\.test/i);
    assert(deliveries.at(-1).message.includes(title));
  }
  rejectMessage = true;
  const rejectedBusiness = await post("business-enquiry", business);
  assert.equal(rejectedBusiness.status, 502);
  assert.equal(rejectedBusiness.body.ok, false);
  assert.equal(deliveries.length, businessBefore + 3);

  const businessRoutes = ["/partners", "/become-a-partner", "/testimonials", "/engagement-models", "/business-enquiries", "/request-proposal"];
  for (const path of businessRoutes) {
    const response = await fetch(origin + path);
    assert.equal(response.status, 200, path);
    assert.match(await response.text(), /<title>[^<]+AIML Labs<\/title>/, path);
  }
  for (const [legacy, target] of [["/request-a-proposal", "/request-proposal"], ["/client-testimonials", "/testimonials"]]) {
    const response = await fetch(origin + legacy, { redirect: "manual" });
    assert.equal(response.status, 308);
    assert.equal(response.headers.get("location"), target);
  }


  let limited;
  for (let index = 0; index < 60; index++) {
    const response = await post("contact", {});
    if (response.status === 429) {
      limited = response;
      break;
    }
    assert.equal(response.status, 422);
  }
  assert(limited?.headers.get("Retry-After"));
  assert.equal(deliveries.length, 11);
  assert.equal((await fetch(origin + "/request-a-proposal", { redirect: "manual" })).status, 308);
  if (admin) await admin.verifyAdmin(origin,fixture);
  console.log("Passed: validation, malformed requests, origin checks, upload restrictions, duplicate protection, SMTP routing and refusal, retry, rate limiting, all learning routes, resume restrictions, HR and business form routing, business routes, and redirects.");
} finally {
  server.kill();
  for (const socket of sockets) socket.destroy();
  sink.close();
  if (fixture) await fixture.close();
}
