# Backend Setup — Drill Tours Ltd

This covers everything needed to make the reservation form, contact form, and
email/Sheets logging actually work in production. Nothing here is optional —
without it, the forms will show an error to visitors instead of submitting.

---

## 1. Email sending (Resend)

The reservation and contact forms send email via [Resend](https://resend.com).

1. Create a free account at resend.com (free tier: 3,000 emails/month, 100/day — more than enough to start).
2. Go to **API Keys** → **Create API Key**. Copy it immediately — Resend won't show it again.
3. Add it as an environment variable: `RESEND_API_KEY`

**"From" address — domain verification still needed:** `drilltours.com` is already owned, and the
code already uses it (`reservations@drilltours.com` / `contact@drilltours.com`). But Resend will
silently reject sends from any domain it hasn't verified yet. Before the forms will actually
deliver email, go to Resend → **Domains** → **Add Domain** → enter `drilltours.com` → Resend gives
you 2-3 DNS records (TXT/MX/CNAME) to add wherever the domain is registered. This usually takes
under an hour to verify once the records are added, occasionally longer for DNS propagation.

**Until verification completes:** temporarily change the `from:` field back to
`onboarding@resend.dev` in both `app/api/reserve/route.js` and `app/api/contact/route.js` so you
can keep testing — Resend always allows sending from that address regardless of domain status.
Switch back to the `drilltours.com` addresses once verified.

**Where the emails go:** controlled by two environment variables, both currently defaulting to
`DrillTours@gmail.com`:

- `RESERVATION_INBOX`
- `CONTACT_INBOX`

You can point these at different addresses if you'd rather reservations and general contact
messages land in separate inboxes. **Note:** `DrillTours@gmail.com` does not exist yet — create
it at gmail.com whenever ready. Until it exists, emails will fail to deliver (the form will still
show a success message to the visitor since Sheets logging — see below — acts as a backup record,
but you won't receive the email itself).

---

## 2. Google Sheets logging

Every submission also gets logged as a row in a Google Sheet, so you have a running record even
if an email gets missed or lands in spam.

### Create the sheet
1. Make a new Google Sheet. Name two tabs exactly: `Reservations` and `Contact Messages`.
2. Add header rows for clarity (not required by the code, but helpful for you):
   - `Reservations` tab: `Submitted At, Name, Email, Country, Phone, Destination, Travelers, Date, Package, Notes`
   - `Contact Messages` tab: `Submitted At, Name, Email, Message`
3. Copy the Sheet ID from its URL: `https://docs.google.com/spreadsheets/d/THIS_PART_IS_THE_ID/edit`

### Create a service account (this is how the website gets permission to write to your sheet)
1. Go to [Google Cloud Console](https://console.cloud.google.com).
2. Create a new project (any name, e.g. "Drill Tours Website").
3. Enable the **Google Sheets API** for that project (search for it in the top search bar → Enable).
4. Go to **IAM & Admin → Service Accounts → Create Service Account**. Any name is fine.
5. Once created, click into it → **Keys** tab → **Add Key → Create new key → JSON**. This downloads a JSON file — keep it safe, it's effectively a password.
6. Open that JSON file. You need two values from it:
   - `client_email` → this is your `GOOGLE_SERVICE_ACCOUNT_EMAIL`
   - `private_key` → this is your `GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY`

### Share the sheet with the service account
1. Open your Google Sheet → **Share**.
2. Paste in the `client_email` value (looks like `something@your-project.iam.gserviceaccount.com`).
3. Give it **Editor** access. Without this step, the website cannot write to the sheet.

### Environment variables
- `GOOGLE_SHEET_ID`
- `GOOGLE_SERVICE_ACCOUNT_EMAIL`
- `GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY` — paste the entire private key including
  `-----BEGIN PRIVATE KEY-----` and `-----END PRIVATE KEY-----`. When pasting into Vercel's
  environment variable UI, keep it as one single-line value with `\n` written literally
  (the JSON file already formats it this way — don't "fix" the line breaks).

If these three variables aren't set, the site still works — it just skips Sheets logging silently
and logs a warning. Email sending (above) is independent of this and will still work on its own.

---

## 3. Setting environment variables

### Locally (for testing before deploying)
Create a file named `.env.local` in the project root (same level as `package.json`):

```
RESEND_API_KEY=re_xxxxxxxxxxxx
RESERVATION_INBOX=DrillTours@gmail.com
CONTACT_INBOX=DrillTours@gmail.com
GOOGLE_SHEET_ID=xxxxxxxxxxxxxxxxxxxxxxxxxx
GOOGLE_SERVICE_ACCOUNT_EMAIL=xxxx@xxxx.iam.gserviceaccount.com
GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nXXXX\n-----END PRIVATE KEY-----\n"
```

This file is already in `.gitignore` — it will never get committed or uploaded to GitHub, which is
correct, since it contains secrets.

### On Vercel (for the live site)
Project → **Settings → Environment Variables** → add each one individually, then redeploy.

---

## 4. Testing it actually works

1. Run `npm run dev`, open the site locally, submit the reservation form with a real email address
   you can check.
2. Check: did an email arrive? Did a new row appear in the Google Sheet?
3. If something fails, check the terminal running `npm run dev` — every route logs exactly what
   went wrong (missing env var, bad credentials, etc.) rather than failing silently.

---

## 5. Outstanding items not covered by this setup

- **Social media links** in the footer (Instagram, Facebook, LinkedIn) are placeholders (`#`)
  pending the real URLs.
- **"Five Days on the Gold Coast"** and **"Understanding Kente"** journal posts are live pages
  with a "coming soon" notice — send the real article text whenever ready and they'll be dropped
  straight into the existing page templates at `app/journal/five-days-gold-coast/page.js` and
  `app/journal/understanding-kente/page.js`.
