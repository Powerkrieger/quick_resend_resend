import { Resend } from "resend";
import { emails } from "./emails.js";

// ── Preflight checks ──────────────────────────────────────────────────────────

if (!process.env.RESEND_API_KEY || process.env.RESEND_API_KEY === "re_your_api_key_here") {
  console.error("❌ Set RESEND_API_KEY in .env before sending.");
  process.exit(1);
}

if (emails.length === 0) {
  console.error("❌ No emails found in emails.js.");
  process.exit(1);
}

const invalid = emails.filter(e => !e.from || !e.to || !e.subject || !e.html);
if (invalid.length > 0) {
  console.error(`❌ ${invalid.length} email(s) are missing required fields (from/to/subject/html):`);
  invalid.forEach(e => console.error("   →", e.to ?? "(no to)"));
  process.exit(1);
}

console.log(`\n📬 Ready to send ${emails.length} email(s)\n`);
emails.forEach((e, i) => console.log(`  ${i + 1}. ${e.to}  —  "${e.subject}"`));
console.log();

// ── Send ──────────────────────────────────────────────────────────────────────

const resend = new Resend(process.env.RESEND_API_KEY);

const DELAY_MS = 300;
const results = { ok: 0, failed: [] };

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

for (let i = 0; i < emails.length; i++) {
  const email = emails[i];
  console.log(`Sending ${i + 1}/${emails.length}  →  ${email.to}`);

  try {
    await resend.emails.send(email);
    console.log("  ✅ Sent");
    results.ok++;
  } catch (err) {
    console.warn(`  ⚠️  Failed (${err.message}) — retrying in 1s…`);
    await sleep(1000);
    try {
      await resend.emails.send(email);
      console.log("  ✅ Retry succeeded");
      results.ok++;
    } catch (err2) {
      console.error(`  ❌ Retry failed: ${err2.message}`);
      results.failed.push(email.to);
    }
  }

  if (i < emails.length - 1) await sleep(DELAY_MS);
}

// ── Summary ───────────────────────────────────────────────────────────────────

console.log(`\n── Summary ──────────────────────────────`);
console.log(`  Sent:   ${results.ok}/${emails.length}`);
if (results.failed.length > 0) {
  console.log(`  Failed: ${results.failed.length}`);
  results.failed.forEach(to => console.log(`    • ${to}`));
}
console.log();
