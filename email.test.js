const { test } = require("node:test");
const assert = require("node:assert/strict");
const { emailJobs, RECIPIENT } = require("./email");

test("disabled email does not create a connection", async () => {
  assert.deepEqual(await emailJobs([], 0, {}, () => { throw Error("must not connect"); }), { skipped: true });
});
test("enabled email requires sender credentials", async () => {
  await assert.rejects(emailJobs([], 0, { EMAIL_ENABLED: "true" }), /SMTP_USER/);
});
test("delivers results to the fixed recipient over TLS", async () => {
  let options, message, closed = false;
  const result = await emailJobs([{roleTitle:"AI evaluator", company:{name:"Example"}, url:"https://example.com/job"}], 100,
    {EMAIL_ENABLED:"true", SMTP_USER:"sender@example.com", SMTP_PASS:"test-only"},
    config => { options = config; return {
      sendMail: async mail => { message = mail; return {accepted:[RECIPIENT]}; },
      close: () => { closed = true; },
    }; });
  assert.equal(result.accepted, true);
  assert.equal(options.secure, true);
  assert.equal(message.to, "romeroopsai@gmail.com");
  assert.match(message.text, /AI evaluator/);
  assert.match(message.text, /first page/);
  assert.match(message.text, /https:\/\/example.com\/job/);
  assert.equal(closed, true);
});
test("recipient rejection fails and closes transport", async () => {
  let closed = false;
  await assert.rejects(emailJobs([], 0,
    {EMAIL_ENABLED:"true", SMTP_USER:"sender@example.com", SMTP_PASS:"test-only"},
    () => ({sendMail:async()=>({accepted:[]}),close:()=>{closed=true;}})), /did not accept/);
  assert.equal(closed, true);
});
test("SMTP failures propagate and close transport", async () => {
  let closed = false;
  await assert.rejects(emailJobs([], 0,
    {EMAIL_ENABLED:"true", SMTP_USER:"sender@example.com", SMTP_PASS:"test-only", SMTP_PORT:"587"},
    options => { assert.equal(options.requireTLS,true); return {
      sendMail:async()=>{throw Error("SMTP unavailable");},close:()=>{closed=true;}
    }; }), /SMTP unavailable/);
  assert.equal(closed, true);
});
