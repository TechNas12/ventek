<p align="center">
  <img src="public/brand/ventek-poster.webp" alt="VenTek: build tech for your business. AI, automation, consulting." width="720">
</p>

<h1 align="center">VenTek website</h1>

<p align="center">
  <b>AI agents, automations and websites for small businesses.</b><br>
  For owners who would rather run the business than answer "is this in stock?" at 11:42 pm.
</p>

<p align="center">
  <img alt="Next.js 16.4.6" src="https://img.shields.io/badge/Next.js-16.4.6-000000?logo=nextdotjs&logoColor=white">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white">
  <img alt="Plain HTML front page" src="https://img.shields.io/badge/front%20page-plain%20HTML-004BFF">
</p>

---

## The 30-second pitch

A shop owner gets a WhatsApp message at midnight. Nobody answers until morning, and by then the customer has
bought from someone else. VenTek builds the thing that answers. It checks the stock sheet, holds the delivery
slot, sends the invoice and updates the spreadsheet, while the owner sleeps.

This repo is the website that sells it. It has one job: turn a visitor into a booked free call.

## The tour 🎟️

### 1. The hero: first impressions, no small talk

The heading says what we do. The button says what to do next. The inbox underneath shows an AI agent
answering a real-looking customer in real time. No stock photo of a handshake.

![Hero section with the headline "AI automation for small businesses" and a WhatsApp inbox where an agent replies about a teak table](docs/screenshots/01-hero.jpg)

### 2. Four things we build

Each card shows a small, working mock of the thing itself. These are not drawings: they are live HTML, and the
chat plays out its conversation on a loop.

![AI agent chat booking a clinic appointment, and a website calendar with booked discovery calls](docs/screenshots/02-services-agents-websites.jpg)

![Invoice automation switches and a "Jobs closed" dashboard showing 42](docs/screenshots/03-services-automations-dashboards.jpg)

### 3. Works with the tools you already use

A hub of the apps small businesses actually live in: WhatsApp, Gmail, Sheets, Calendar, Stripe, Slack and
QuickBooks. Below it, the technologies we build with roll past like the credits of a very nerdy film.

![Diagram connecting "Your system" to WhatsApp, Gmail, Google Sheets, Google Calendar, Stripe, Slack and QuickBooks, with a rolling row of technologies below](docs/screenshots/04-tools-and-tech-row.jpg)

### 4. Our goal and our vision

The page switches to a light band and opens with a circle reveal. The message is the short version of why
VenTek exists: give the owner their day off back.

![Goal and vision section beside the VenTek brand poster](docs/screenshots/05-goal-and-vision.jpg)

### 5. From first call to launch in 14 to 21 days

Four steps, a fixed price before any code, and a launch checklist that ticks itself off.

![Four process steps beside a launch plan checklist that is 4 of 5 done](docs/screenshots/06-process.jpg)

### 6. The form: where visitors become conversations

Name, contact number, optional email and a message. Then one big blue button: **Book a free call**. Next to it, a
notification card shows what happens after you press it.

![Booking form with name, contact number, optional email and message fields](docs/screenshots/07-booking-form.jpg)

### 7. And yes, it works on a phone

<table>
  <tr>
    <td align="center"><img src="docs/screenshots/08-phone-hero.jpg" alt="The hero on a phone" width="300"></td>
    <td align="center"><img src="docs/screenshots/09-phone-form.jpg" alt="The booking form on a phone" width="300"></td>
  </tr>
</table>

> The names, messages and numbers inside the mocks (Kavita, the teak table, "Jobs closed 42") are made up to
> show what the products do. No customer data was harmed in the making of these screenshots.

## Run it locally 🚀

You need Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. That's it. The form already works: leads land in `data/leads.json`.

For a production build:

```bash
npm run build
npm start
```

## Where leads go 📬

When someone presses **Book a free call**, the form posts to `/api/contact`. The route checks that name,
contact number and message are filled in, then sends the lead to up to three places:

| Where | When | Set up with |
| --- | --- | --- |
| `data/leads.json` | Always (newest lead first) | Nothing, it just works |
| A Google Sheet, or any webhook | When the variable is set | `GOOGLE_SHEET_WEBHOOK_URL` |
| An email alert with WhatsApp and email reply buttons | When both variables are set | `EMAIL_USER`, `EMAIL_PASS` (a Gmail app password) |

Put them in `.env.local`, which git ignores:

```bash
GOOGLE_SHEET_WEBHOOK_URL=https://script.google.com/macros/s/your-script-id/exec
EMAIL_USER=alerts@yourdomain.com
EMAIL_PASS=your-gmail-app-password
NOTIFICATION_EMAIL=you@yourdomain.com   # who gets the alert
```

Everything a visitor types is escaped before it goes into the alert email, so nobody can sneak HTML into your
inbox.

> **Deploying to a serverless host such as Vercel?** Its file system is wiped between requests, so
> `data/leads.json` won't keep your leads there. Set up the webhook or the email alert so you don't lose any.

## How it's built 🛠️

The front page is **plain HTML**, not React. It is served as-is so its animations, nav and form scripts run
without anything getting in their way.

```
public/
├── index.html          the whole home page: copy, layout and form
├── assets/             the design kit the page loads (styles, motion, UI mocks, icons)
├── brand/              logo, mark and poster from the VenTek brand kit
├── favicon.svg
└── share.jpg           the preview image for links shared on WhatsApp, LinkedIn and others
src/app/
├── route.ts            serves public/index.html at /
├── layout.tsx          a minimal shell for Next's own pages, such as the 404
└── api/contact/
    └── route.ts        the form's back end: validate, save, sync, email
docs/screenshots/       the pictures in this README
```

**Brand:** near-black `#0a0a0c`, VenTek blue `#004BFF` and white. Headings and body text use Manrope, and labels
use JetBrains Mono.

**Motion:** the hero fades in once on load, the tech row rolls, the vision section opens with a circle reveal,
and buttons and links respond when you hover or press them. Every loop has a pause button, and visitors who turn on reduced motion in
their system settings get a calm, still page.

## Editing the site ✏️

| I want to change... | Go to |
| --- | --- |
| Any headline, paragraph or button text | `public/index.html` |
| The rolling list of technologies | `public/index.html`, the `data-moment="marquee-row"` block |
| The FAQ answers | `public/index.html`, `section#faq` |
| What happens after the form is sent | `src/app/api/contact/route.ts` |
| The WhatsApp number | `public/index.html`, search for `wa.me` |

The page was built and checked with the [tasteskill](https://github.com/Leonxlnx/taste-skill) design skill.
Its gate checks layout, contrast, motion, forms and accessibility in a real browser at desktop and phone sizes.
If you change the layout, run the gate again before you ship.

## Before going live ✅

- [ ] Swap the placeholder fallback address `hello@ventek.example` in the form for a real inbox
- [ ] Set the canonical domain in the page's share tags
- [ ] Confirm the technology list in the rolling row matches what you actually use
- [ ] Add real team and project photographs when you have them
- [ ] Set up the webhook or email alert (see the deployment note above)

---

<p align="center">
  Made by <b>VenTek</b>. We build tech for your business, so you can get back to running it.<br>
  <a href="https://wa.me/919834317366">Message us on WhatsApp</a>
</p>
