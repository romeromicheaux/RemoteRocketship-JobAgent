# Remote Rocketship AI Job Agent

🔗 **[View Project on GitHub](https://github.com/romeromicheaux/RemoteRocketship-JobAgent)**

A Node.js-based job discovery and resume-matching application that uses the Remote Rocketship API to identify and rank relevant remote AI employment opportunities.

## Overview

This project automates parts of the job search process by retrieving remote job listings, filtering opportunities, and comparing job requirements against skills extracted from a resume.

## Key Features

- Retrieves job opportunities through the Remote Rocketship API
- Searches across AI evaluation, response quality, content review, and data annotation roles
- Filters opportunities for U.S.-remote relevance
- Extracts resume text from Microsoft Word documents
- Ranks opportunities using skill-based matching logic
- Displays relevant job opportunities with application links

## Technology Stack

- **JavaScript / Node.js** — Application logic
- **Remote Rocketship API** — Job discovery
- **Mammoth.js** — Word document text extraction
- **Git / GitHub** — Source control and project hosting

## Security

API authentication uses the `REMOTE_ROCKETSHIP_API_KEY` environment variable. API credentials, personal resumes, and installed dependencies are excluded from the repository.

## Project Repository

[View Remote Rocketship AI Job Agent on GitHub](https://github.com/romeromicheaux/RemoteRocketship-JobAgent)

## Purpose

This project demonstrates practical API integration, JavaScript development, data filtering, and automated job relevance scoring.

## Email delivery

Requires Node.js 18 or later. Run `npm install`, then configure these environment variables in your local runtime or hosting provider's secret settings:

- `REMOTE_ROCKETSHIP_API_KEY`: your existing job API key.
- `EMAIL_ENABLED=true`: explicitly enables email on each run.
- `SMTP_USER`: the sending account's email address.
- `SMTP_PASS`: the sending account's SMTP credential.
- `SMTP_HOST`: defaults to `smtp.gmail.com`.
- `SMTP_PORT`: defaults to `465` (TLS). Port `587` requires STARTTLS.

The recipient is fixed to `romeroopsai@gmail.com`. Run `node index.js` to retrieve jobs and send one plain-text digest, including an empty-results digest if no jobs match. Email is disabled unless explicitly enabled. Missing credentials and sending failures produce a nonzero exit status.

Keep credentials out of source control and chat. For Gmail, use an account-supported app password, never the regular account password. Account authorization must be completed by the account owner.

This change does not schedule runs, deduplicate jobs, or retrieve additional pages: each run requests the first 20 matches. Repeating a run can repeat the email. SMTP acceptance confirms that the mail server accepted the recipient, not inbox delivery.

Run `npm test` for mocked delivery checks. These tests do not send real email.
