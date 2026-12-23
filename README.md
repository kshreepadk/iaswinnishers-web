# IAS Winnishers — Next.js + Tailwind + Supabase

The framework rebuild of the site: Next.js (React) + Tailwind CSS for the
frontend, Supabase (Postgres) for the backend. This replaces the original
plain HTML site entirely — all pages (Home, Programs, Resources, Career
Counselling, About, Blog + 6 articles, Contact) are built, and forms now
save real submissions to a database instead of just showing a popup.

## Running it locally

You'll need [Node.js](https://nodejs.org) installed (version 18+).

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`. Note: the forms won't actually save
anything until you complete the backend setup below.

## Backend setup (Supabase) — do this once

The Contact form and every "send me this resource" form on the site submit
to `/api/leads`, which saves them into a Supabase database table. Without
this setup, submitting a form will show an error instead of succeeding.

1. **Create a free account** at [supabase.com](https://supabase.com) and
   create a new project (pick any name/region; the free tier is plenty for
   this).
2. **Create the database table**: in your Supabase project, go to the
   **SQL Editor** in the left sidebar → "New query", paste in the contents
   of `supabase/schema.sql` from this project, and click "Run." This creates
   the `leads` table that stores every submission.
3. **Get your API keys**: go to **Settings → API** in your Supabase project.
   You need two values:
   - **Project URL** (looks like `https://abcdefgh.supabase.co`)
   - **service_role key** (under "Project API keys" — click "Reveal" to see
     it; this is a long secret string, different from the "anon" key)
4. **Add them locally**: copy `.env.local.example` to a new file named
   `.env.local` in the project root, and paste in your real URL and key.
5. **Add them to Vercel** (for the live site): in your Vercel project →
   Settings → Environment Variables, add `SUPABASE_URL` and
   `SUPABASE_SERVICE_ROLE_KEY` with the same values. Redeploy after adding
   them (Vercel → Deployments → click the "..." on the latest one → Redeploy).
6. **Restart** `npm run dev` if it was already running, so it picks up the
   new `.env.local` file.

Once this is done, submit a test entry through the Contact form, then check
Supabase → **Table Editor → leads** — your test submission should appear
there. That confirms everything is wired up correctly.

### Viewing your leads day-to-day

Supabase's **Table Editor** (in the left sidebar) is a spreadsheet-like view
of every submission — name, email, phone, which form it came from (the
`source` column), and when. No extra tool needed to check for new leads.

### ⚠️ Never commit `.env.local`

It's already listed in `.gitignore`, so a normal `git add .` / `git commit`
won't include it — but never manually add it or paste its contents
anywhere public. The service role key has full access to your database.

## How resource downloads work

The three free resources (NCERT booklist, PYQs by topic, syllabus map) are
static PDF files sitting in `public/resources/`, which makes them directly
downloadable from the live site the moment it's deployed (e.g.
`https://iaswinnishers.com/resources/ncert-booklist.pdf` works on its own).

When someone fills in the form for one of them:
1. Their name and email are saved to the `leads` table in Supabase (same
   as every other form on the site).
2. The browser immediately downloads the matching PDF — no waiting on
   anything, this part never depends on email.
3. A short "thanks for downloading" email is also sent, with how to reach
   us for any questions. This part *does* need the Resend setup below —
   if it's not configured, the download still works fine, the email is
   just silently skipped (see the server logs if you want to confirm).

### Adding a new downloadable resource later

1. Drop the new PDF into `public/resources/`.
2. In `src/app/resources/page.jsx`, add one entry to the `RESOURCES` array
   at the top (title, body text, and the `file` path).
3. Also add a matching entry to `RESOURCE_TITLES` in
   `src/app/api/leads/route.js`, so the thank-you email uses a proper
   title instead of skipping the email for that resource.

## Email setup (Resend) — do this once

This powers only the short "thanks for downloading" follow-up email — the
download itself never depends on this being set up.

1. **Sign up** at [resend.com](https://resend.com) (free tier: 3,000
   emails/month, far more than this site needs).
2. **Get your API key**: in the Resend dashboard, go to **API Keys** →
   "Create API Key". Copy it.
3. **Add it locally**: put it in `.env.local` as `RESEND_API_KEY=...`
   (see `.env.local.example`).
4. **Add it to Vercel** too, same as the other keys (Settings →
   Environment Variables), then redeploy.

**Getting started vs. production:** by default, emails send from
`onboarding@resend.dev`, which works immediately with zero extra setup —
good for testing. Before this feels fully "real" to aspirants, verify your
own domain in Resend (Domains → Add Domain, then add the DNS records it
gives you) and change the `from` address in `src/lib/email.js` to something
like `IAS Winnishers <hello@iaswinnishers.com>`. An unverified sending
domain can land in spam more often — verifying your domain fixes that.

## Instant enquiry alerts (Telegram + email) — do this once

Every form on the site (contact form, resource downloads, newsletter, waitlists)
sends you an alert on **Telegram**, by **email** and on **WhatsApp** (if
configured) at the same time. If one fails, the others still arrive. Every lead
is also saved in `/admin/leads`.

### Telegram (5 minutes)
1. In Telegram, search for **@BotFather** and send `/newbot`. Give the bot a name
   and a username ending in `bot`. BotFather replies with a **token**.
2. Open your new bot in Telegram and press **Start**, then send it any message.
3. In a browser, open `https://api.telegram.org/bot<YOUR_TOKEN>/getUpdates`
   (put your token in place of `<YOUR_TOKEN>`). Find `"chat":{"id":123456789`.
   That number is your **chat ID**.
4. In Vercel: Settings, Environment Variables, add `TELEGRAM_BOT_TOKEN` and
   `TELEGRAM_CHAT_ID` for Production. To alert several people, make a Telegram
   group, add the bot to it, and put the group ID (it starts with `-100`) in
   `TELEGRAM_CHAT_ID`. Separate several IDs with commas.

### Email alert
Add `OWNER_NOTIFY_EMAIL` in Vercel (your email address). With Resend's default
sender, it can only deliver to the email address your Resend account was created
with. To email other addresses, verify your domain in Resend first.

### Finish
Redeploy in Vercel (environment variable changes only apply after a redeploy),
then submit the contact form on your site to test. Check Vercel, Logs if
nothing arrives. Lines like "Telegram not configured" show what is missing.

## WhatsApp notifications (optional, unofficial) — do this once

Whenever **anyone submits any form** on the site — the Contact form, a
resource download, the newsletter signup — you get a WhatsApp message with
their details (name, email/phone, which form, and their message if any).
This is a notification *to you*, not a message sent to the person who
submitted the form.

**An honest note on the approach:** this uses
[CallMeBot](https://www.callmebot.com/blog/free-api-whatsapp-messages/), a
free, community-run service — not Meta's official WhatsApp Business API.
The official API requires business verification and pre-approved message
templates (can take days). CallMeBot works immediately with no signup at
all, at the cost of being an unofficial, best-effort service — genuinely
fine for a personal alert like this, but not something to build
customer-facing WhatsApp messaging on. If you ever want to *message
aspirants* over WhatsApp (not just notify yourself), that's a bigger,
separate project using the official Meta Business API.

### Setup

1. **On your phone**, save CallMeBot's bot number as a contact. **Get the
   current number from the official page**
   (callmebot.com, "Free API WhatsApp Messages"), because CallMeBot changes
   it from time to time and an old number will never reply with a key.
2. **Open WhatsApp** and send this exact message to that number:
   `I allow callmebot to send me messages`
3. Within a minute or two, you'll get a reply back with your personal API
   key (a short number).
4. **Add both to `.env.local`**:
   - `WHATSAPP_NOTIFY_PHONE` — your own number, in international format
     with no `+`, no spaces (e.g. `919886273325`)
   - `WHATSAPP_APIKEY` — the key CallMeBot just sent you
5. **Add both to Vercel** too (Settings → Environment Variables), then
   redeploy.
6. **Want a second person notified too** (e.g. a co-founder or coach)?
   They repeat steps 1–3 from **their own phone** — CallMeBot ties each
   key to the number that requested it, so your key won't work for their
   number. Add their details as `WHATSAPP_NOTIFY_PHONE_2` and
   `WHATSAPP_APIKEY_2`. If you only want one recipient, just leave both
   of these blank.

### If no key arrives
- You are probably messaging an outdated number. Re-check the number on the
  official CallMeBot page and try again.
- Send the exact text `I allow callmebot to send me messages` from the WhatsApp
  account of the phone number you will use. Activation can take a few minutes.
- If it still fails, email support@callmebot.com, or rely on the Telegram and
  email alerts above, which do not depend on CallMeBot.

### Testing it

Submit any form on your live site yourself (the Contact form is the
easiest test). You should get a WhatsApp message within a few seconds. If
nothing arrives, check your Vercel deployment's logs for a line starting
with "CallMeBot" — it'll say exactly what went wrong (usually an expired
key, since CallMeBot keys can need re-activating after long inactivity —
just repeat step 2 if that happens).

## Admin dashboard — do this once

Every form submission (Contact form, resource downloads, newsletter
signups) is saved to Supabase, but checking a raw database table isn't
practical day-to-day. There's a simple, password-protected dashboard at
**`/admin/leads`** for you and your coaches to actually work leads —
mark someone Contacted/Enrolled/Not Interested, add follow-up notes, and
filter the list.

### Setup

1. **Run the migration**: in Supabase's SQL Editor, run the contents of
   `supabase/migration-002-admin-dashboard.sql` (adds the `status` and
   `notes` columns to the `leads` table you already created).
2. **Set a password**: in `.env.local`, set `ADMIN_PASSWORD` to whatever
   you and your coaches will type in to log in. Add the same value in
   Vercel's Environment Variables.
3. **Set a session secret**: also set `ADMIN_SESSION_SECRET` to a long
   random string (this is *not* a password anyone types — it's what keeps
   login sessions secure). Run `openssl rand -hex 32` in a terminal to
   generate one, or use any password generator. Add it to Vercel too.
4. Restart `npm run dev` (or redeploy on Vercel) so the new environment
   variables take effect.

### Using it

Go to `yoursite.com/admin/login`, enter the password, and you're in. This
page is intentionally **not linked anywhere on the public site** — it's
only reachable if you type the URL directly, and it's excluded from search
engines via `robots.txt`.

### An honest limitation of this approach

This uses one shared password for everyone with admin access — there's no
way to tell which coach made a particular change, and if the password
leaks, everyone needs a new one. That's a fine trade-off for a small team
checking leads once a day, but it's not real multi-user access control. If
you eventually want individual coach logins (each coach only sees their
own assigned leads, audit history of who changed what), that's a natural
upgrade to build on Supabase's own Authentication system — a bigger step,
worth doing once the team and lead volume actually justify it.



1. Push this project to a GitHub repository.
2. Go to [vercel.com](https://vercel.com), sign in with GitHub, "Add New
   Project," select this repo, and click "Deploy" — Vercel auto-detects
   Next.js, no configuration needed.
3. Add the two Supabase environment variables (see above) before or after
   the first deploy — either way, redeploy once they're set.
4. To use your real domain: Vercel project → Settings → Domains → add
   `iaswinnishers.com`, then update your domain's DNS records as instructed
   there.

From then on, every push to the `main` branch on GitHub automatically
redeploys the live site.

## Project structure

```
src/
  app/
    layout.jsx              Root layout — wraps every page in Header + Footer
    page.jsx                 Homepage
    globals.css               Tailwind imports, fonts, shared classes (.btn, .eyebrow, .card, .field-input, .prose-content)
    about/page.jsx             About Us
    programs/page.jsx          Programs (all 7 programs)
    resources/page.jsx         Resources (lead magnets)
    career-counselling/page.jsx
    contact/page.jsx           Contact + booking form
    blog/page.jsx               Blog listing
    blog/[slug]/page.jsx        Single dynamic route renders all 6 blog posts
    api/leads/route.js          Backend endpoint — saves form submissions to Supabase
  components/
    Header.jsx                 Nav bar + mobile menu
    Footer.jsx
    PageHero.jsx                Shared breadcrumb/heading block used on every inner page
    ContactForm.jsx             Client component — the Contact page's booking form
    LeadForm.jsx                Client component — reusable lead-magnet form, triggers instant PDF download
    VideoEmbed.jsx               Lazy-loading YouTube embed (thumbnail + play button facade)
  content/
    blog-posts.js                All 6 blog articles as structured data
  lib/
    supabaseServer.js            Server-only Supabase client (never exposed to the browser)
    youtube.js                    Fetches latest videos from the YouTube channel's RSS feed
supabase/
  schema.sql                    Run once in Supabase's SQL Editor to create the leads table
public/
  logo.png
  resources/                     The three downloadable PDFs (NCERT booklist, study planner, syllabus map)
tailwind.config.js               Design tokens (colors, fonts)
.env.local.example                Template for your local secret keys
```

## Editing content

Nothing is duplicated across files — Header and Footer are each defined
**once**. To edit a page's text, open its `page.jsx` file; most content
sits in plain arrays near the top (e.g. `FEATURES`, `PROGRAMS`,
`TESTIMONIALS` in the homepage) which is usually the easiest place to make
a change. To add a new blog post, add one entry to `src/content/blog-posts.js`
— no new page file needed.

## What's next (LMS roadmap)

This backend setup (Supabase) is also the foundation for the actual student
learning platform when you're ready to build it — Supabase includes user
authentication and file storage alongside the database, so logins, course
content, and student dashboards can be built on the same system rather than
starting over. That's a substantially bigger project than this form-capture
setup — worth planning as its own phase when you're ready.
