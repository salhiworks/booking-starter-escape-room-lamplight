# Escape Room Booking Website: "Lamplight" Starter

A finished booking website for an escape room with one room, booked whole by one group at a time, ready to make your own with Claude Code and publish on Hostinger.
It ships as **The Cartographer's Room**, a fictional escape room in the Old Town of Edinburgh (Europe/London, GBP, en-GB).

A website you can look round. The first screen is a map maker's study in the dark, and the pointer, a finger or the arrow keys carry a lamp across it. Her things have labels in her hand, four of them begin in red ink, and those letters open the brass lock on the chest: every lamp comes up and her last map unrolls. Booking is never behind the lock. The rest of the page is made of the same room: prices on the drawers of the plan chest, a barometer that reads how hard the hour will feel, and an hour drawn as one candle that burns down as you scroll.

- **First screen**: two photographs of the same study, dark and lit, and a lamp to carry over them with a mouse, a finger or the keyboard. Everything can be read without it.
- **The lock**: four letter wheels to drag, press or type on. It answers some of the wrong words people try, and “Show me the answer” is always beside it. The owner changes the word by changing the labels.
- **Games and prices**: five drawers of the plan chest, each with a brass label, its price for the whole group and a brass pull that books it.
- **How hard is it**: say who is coming and a barometer reads Gentle, Fair, Knotty or Stormy, with honest advice and the game that fits.
- **The hour**: one candle with five marks in the wax. It burns down as the page is scrolled.
- **Straight answers**: walking out, fright, darkness, age, stairs, being late.
- **Online booking**: One booking is the whole room for one group of two to six people, at one price. A day and time, contact details, an optional note and an emailed 6-digit code; the time is confirmed as soon as the code is entered.
- **The owner dashboard** at `/admin/`: games, services and prices, hours and closures, email health, and the website's own text, pictures and brand colour.

**The look.** Bottle green panelling, dark wood and parchment, with lamplight as the only bright colour and oxblood for her red ink. Grenze Gotisch at very large sizes, Crimson Pro for reading. Photographs lit only by a green desk lamp, a candle or a street lantern.

Booking runs on [`@profitstudio/booking-engine`](https://www.npmjs.com/package/@profitstudio/booking-engine) **2.0.1** (pinned) with your own Supabase project and Resend for email.

## 1. Try it (no accounts needed)

```bash
npm install
npm run dev:demo   # the full Live Demo: book, then see it at /admin/
npm run dev        # preview mode: the website with sample times, nothing saved
```

In the Live Demo everything stays in your browser. Nothing is sent anywhere.

## 2. Make it yours with Claude Code

Open this folder in a Claude Code session and paste the prompt in [`CUSTOMIZE.md`](CUSTOMIZE.md), filled in with your business. Claude edits a short list of files (name, city, words, colours); the booking system, the dashboard and the layout stay as they are.

Services, prices, lengths, hours and contact details are **not** code: you set them in the dashboard once the booking backend is connected.

**Nothing is invented.** The page gives no success rate, no record times, no reviews and no awards, and it makes no safety promise. If your room must display a licence, an age limit, a fire notice or insurance details, add them in your own words.

## 3. Connect real bookings

You need a free Supabase project and a Resend account for booking emails.

```bash
cp .env.example .env.local    # your Supabase Project URL + Publishable key (Windows Command Prompt: copy .env.example .env.local)
npx supabase@2 login          # once, in your own terminal
npx booking-engine connect --admin you@example.com
```

`connect` links the project, sets up the database and the booking-email function, and tells you exactly what is left for you to do (your dashboard login and the two email secrets). Full steps: the Profit Studio guide *Build a Premium Booking Website with Claude Code*, Step 3, or `node_modules/@profitstudio/booking-engine/docs/INTEGRATION.md` §11.

Never put a Supabase **Secret** key or your Resend API key in `.env.local`, in a prompt or in Hostinger. The Resend key lives only in Supabase's Edge Function secrets.

**Currency.** Prices show in the business's own currency and locale (GBP, en-GB here). A new database starts at USD / en-US: set yours in the dashboard → Business before you open bookings.

## 4. Publish on Hostinger

Push this project to a private GitHub repository, then in Hostinger create a **Web App** from it (Websites → Create site → Web App → Import Git Repository):

| Setting | Value |
|---|---|
| Framework | Vite |
| Build command | `npm run build` (never `build:demo`) |
| Output directory | `dist` |
| Node.js | 22 or newer |
| Environment variables | `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` (public values only) |

`dist/` contains the website and `dist/admin/` the dashboard. Every push to `main` redeploys.

## The sample services

| Service | Length | Buffer after | Price |
|---|---|---|---|
| The Cartographer’s Room | 75 min | 30 min | £110 |
| Lights-On Game | 75 min | 30 min | £90 |
| Family Game, with Hints | 90 min | 30 min | £110 |
| Candlelight Game | 75 min | 30 min | £120 |
| Team Game & Debrief | 120 min | 30 min | £190 |

Hours: Tuesday 12:00–21:30 · Wednesday 12:00–21:30 · Thursday 12:00–21:30 · Friday 12:00–22:00 · Saturday 10:00–22:00 · Sunday 10:00–20:00. Times every 30 minutes, 2 hours' notice, up to 90 days ahead.

## What is in this folder

| | |
|---|---|
| `src/site.config.ts` | The business name, time zone and preview contact details |
| `src/content/site.ts` | Everything the owner can edit in the dashboard → Website, with its default text and pictures |
| `src/content/words.ts` | The booking window's words (what a booking is called, the steps, the button) and its shape |
| `src/styles/tokens.css` | The design's colours, type and spacing in one file; [`DESIGN.md`](DESIGN.md) explains the system |
| `src/components/` | The website's sections; `src/components/booking/` is the booking flow |
| `src/lib/preset.ts` | The sample services and hours used by preview mode and offered in a new dashboard |
| `admin/` + `src/admin-main.tsx` | The packaged dashboard, mounted at `/admin/` |
| `src/demo/` | The Live Demo's in-browser engine and sample data, used only by `dev:demo` / `build:demo` |
| `supabase/` | The engine's database migrations and email function (managed by `npx booking-engine`; do not edit) |
| `CLAUDE.md`, `BOOKING_ENGINE.md` | Rules Claude Code follows in this project |
| `PHOTOS.md`, `photos.provenance.json`, `provenance/` | Where every picture comes from and what you may do with it |

## Commands

```bash
npm run dev          # preview mode (sample data) until .env.local exists: http://localhost:5437
npm run dev:demo     # the Live Demo (in-browser data, dashboard included)
npm run build        # production build → dist/
npm run build:demo   # the public Live Demo build → dist/ (never deploy this as your site)
npx booking-engine doctor             # checks versions, engine files and keys
npx booking-engine doctor --dist dist # after a build: also scans the output for secrets
```

## Licence

The code is MIT-licensed: see [`LICENSE`](LICENSE) (Copyright (c) 2026 Youssef Es-salhi). The pictures and typefaces keep their own terms, listed in [`ASSETS.md`](ASSETS.md) and [`PHOTOS.md`](PHOTOS.md).
