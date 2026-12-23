const RECIPIENT = "romeroopsai@gmail.com";

async function emailJobs(jobs, totalCount, env = process.env, createTransport) {
  if (env.EMAIL_ENABLED !== "true") return { skipped: true };
  if (!env.SMTP_USER || !env.SMTP_PASS) {
    throw new Error("Email enabled: configure SMTP_USER and SMTP_PASS.");
  }
  const port = Number(env.SMTP_PORT || 465);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("SMTP_PORT must be a valid port.");
  }
  const factory = createTransport || require("nodemailer").createTransport;
  const transport = factory({
    host: env.SMTP_HOST || "smtp.gmail.com",
    port,
    secure: port === 465,
    requireTLS: port !== 465,
    auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
    connectionTimeout: 15000,
    greetingTimeout: 15000,
    socketTimeout: 30000,
  });
  const text = [
    "Remote Rocketship job results",
    "Total matching jobs: " + (totalCount ?? jobs.length),
    "Jobs in this email: " + jobs.length,
    "This run retrieves the first page, up to 20 jobs.",
    "",
    ...(jobs.length ? jobs.map(job => [
      "Job: " + (job.roleTitle || "Untitled"),
      "Company: " + (job.company?.name || "Unknown"),
      "Salary: " + (job.salaryRange || "Not listed"),
      "Apply: " + (job.url || "Not provided"),
    ].join("\n")) : ["No matching jobs returned."]),
  ].join("\n\n");
  try {
    const result = await transport.sendMail({
      from: env.SMTP_USER,
      to: RECIPIENT,
      subject: "Remote Rocketship: " + jobs.length + " job results",
      text,
    });
    if (!result.accepted?.some(address => address.toLowerCase() === RECIPIENT)) {
      throw new Error("The mail server did not accept the recipient.");
    }
    return { accepted: true };
  } finally {
    transport.close?.();
  }
}

module.exports = { emailJobs, RECIPIENT };
