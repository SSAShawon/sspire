<p align="center">
  <img src="public/images/main-logo.png" alt="SSPIRE logo" width="260" />
</p>

<h1 align="center">SSPIRE — Premium Gaming Cafe</h1>

<p align="center">
  A responsive website for a gaming destination in Khulna, Bangladesh.<br />
  Explore the arena, compare session prices, plan a gaming visit, and discover SSPIRE Fit and SSPIRE Eats.
</p>

<p align="center">
  <strong>Gaming · Fit · Eats</strong><br />
  Built with Next.js, React, TypeScript, and Tailwind CSS.
</p>

---

## Contents

- [About the project](#about-the-project)
- [What visitors can do](#what-visitors-can-do)
- [Gaming zones and capacity](#gaming-zones-and-capacity)
- [Gaming prices](#gaming-prices)
- [SSPIRE Fit](#sspire-fit)
- [SSPIRE Eats menu](#sspire-eats-menu)
- [Pages and routes](#pages-and-routes)
- [How the current flows work](#how-the-current-flows-work)
- [Technology](#technology)
- [Run locally](#run-locally)
- [Where to update the content](#where-to-update-the-content)
- [Current implementation notes](#current-implementation-notes)

## About the project

SSPIRE is a dark, futuristic, mobile-responsive website for a premium gaming cafe in **Khulna, Bangladesh**. It brings the cafe’s gaming rooms, game catalogue, prices, booking request interface, compact fitness equipment showcase, food-and-drink menu, and contact details together in one place.

### বাংলায় সংক্ষেপে

এটি খুলনা, বাংলাদেশের SSPIRE Gaming Cafe-এর responsive ওয়েবসাইট। এখানে ৫টি gaming zone ও game library দেখা, ৳-এ session price হিসাব, gaming session-এর request তৈরি, SSPIRE Fit-এর compact equipment সম্পর্কে জানা এবং SSPIRE Eats-এর menu দেখা যায়। ওয়েবসাইট থেকে booking সরাসরি confirm বা সংরক্ষণ হয় না—availability জানতে SSPIRE-কে email করতে হয়। Eats-এ online order/cart নেই; login ও register পাতাগুলোও বর্তমানে demo interface.

The experience is designed to help visitors answer a few practical questions quickly:

- Which gaming zone is right for me or my group?
- What does a session cost in Bangladeshi Taka (`৳`)?
- How do I prepare a session request and confirm availability?
- What equipment is featured in SSPIRE Fit, and what is on the SSPIRE Eats menu?
- How do I contact the SSPIRE team?

## What visitors can do

- **Explore the gaming arena:** browse five zones, view room details and equipment, and explore a searchable game library.
- **Understand the rates:** compare hourly rates and session packages. Pricing cards and booking estimates use the same shared pricing data.
- **Prepare a session request:** choose a zone, station type, number of stations, date, time, and duration; see an estimated total before emailing SSPIRE to confirm availability.
- **See SSPIRE Fit:** review the compact cardio and strength equipment showcase. Access is presented as free for SSPIRE gaming members.
- **Browse SSPIRE Eats:** read the illustrated menu, item descriptions, and prices by category.
- **Get in touch:** use the official email link or prepare a message in the contact form.
- **Navigate on mobile or desktop:** the responsive layout includes accessible navigation, keyboard focus styles, and reduced-motion support.

## Gaming zones and capacity

The public catalogue describes **5 zones and 23 gaming setups**:

| Zone | Setups | What it offers |
| --- | ---: | --- |
| Room 01 · Competitive PC Arena | 10 PCs | A team-oriented competitive PC area |
| Room 02 · Individual PC Zone | 5 PCs | Individual PC gaming stations |
| Room 03 · Console Arena | 3 PS5 + 2 Xbox | Console play in a lounge-style zone |
| Room 04 · Racing Simulator Zone | 2 simulators | Dedicated racing simulator setups |
| Room 05 · VR Zone | 1 VR setup | A dedicated virtual-reality station |
| **Total** | **23 setups** | **5 gaming zones** |

The game library includes PC, console, racing, and VR titles, with room recommendations to help visitors find a suitable setup.

## Gaming prices

All listed prices are **per station/setup** and shown in Bangladeshi Taka. Room 01 and Room 02 have the same PC rates; only Room 01 has group discounts.

| Setup | Hourly rate | Listed package |
| --- | ---: | --- |
| Room 01 PC | ৳240 / hour | 3 hours: ৳660 · 5 hours: ৳1,000 |
| Room 02 PC | ৳240 / hour | 3 hours: ৳660 · 5 hours: ৳1,000 |
| PS5 | ৳400 / hour | 2 hours: ৳760 |
| Xbox | ৳340 / hour | 2 hours: ৳640 |
| Racing Simulator | ৳600 / hour | 30 minutes: ৳360 |
| VR | ৳700 / hour | 30 minutes: ৳400 |

### Room 01 group discounts

The Room 01 PC group tiers apply at the exact station counts below:

| Number of PCs | Discount |
| ---: | ---: |
| 1 PC | 0% |
| 5 PCs | 5% |
| 10 PCs | 10% |

Room 02 has no group discounts. Other Room 01 station counts do not match a group-discount tier. Package and group discounts are **not combined by default**. The current calculator rounds positive totals to the nearest whole taka, with `.50` rounding upward, and does not add tax.

## SSPIRE Fit

**SSPIRE Fit — Train Beyond Limits** is presented as a compact equipment area, not a large commercial gym. The page describes free access for SSPIRE gaming members and showcases:

- 2 treadmills
- 1 exercise bike
- A dumbbell rack with multiple weight options
- 1 adjustable workout bench
- 1 multi-functional strength machine
- Wall mirrors
- Professional rubber gym flooring

The site does not add a separate Fit membership charge or a gym booking flow. Check with SSPIRE directly for current access and availability details.

## SSPIRE Eats menu

**SSPIRE Eats — Fuel Your Game.** displays 13 menu items in three categories. Prices are in Bangladeshi Taka.

### Burgers & Fast Food

| Item | Price |
| --- | ---: |
| Classic Chicken Burger | ৳220 |
| Cheese Burger | ৳260 |
| Personal Pizza | ৳280 |
| French Fries | ৳120 |

### Snacks & Meals

| Item | Price |
| --- | ---: |
| Chicken Sandwich | ৳160 |
| Nachos | ৳180 |
| Chicken Salad | ৳180 |
| Grilled Chicken Meal | ৳280 |

### Drinks

| Item | Price |
| --- | ---: |
| Hot Coffee | ৳120 |
| Cold Coffee | ৳150 |
| Fresh Juice | ৳100 |
| Milkshake | ৳180 |
| Soft Drinks | ৳50 |

The menu photos are **illustrative**, not a promise of actual product presentation. The page is a menu showcase only: it does not include a cart, checkout, or food-ordering system.

## Pages and routes

| Route | Purpose |
| --- | --- |
| `/` | Homepage with featured rooms, games, service links, pricing preview, About section, and contact details |
| `/gaming` | Gaming overview and zone highlights |
| `/gaming/rooms` | Browse the gaming rooms |
| `/gaming/rooms/[id]` | View details for a specific room, such as `/gaming/rooms/01` |
| `/gaming/games` | Search and filter the game library |
| `/gaming/pricing` | Review rates, packages, and Room 01 group pricing |
| `/booking` | Build a session request and view its price estimate |
| `/fit` | SSPIRE Fit equipment showcase |
| `/eats` | Categorized SSPIRE Eats menu |
| `/contact` | Contact information and email-draft form |
| `/login` | Login/register interface |
| `/dashboard` | Player dashboard interface |
| `/games` | Redirects to `/gaming/games` |
| `/pricing` | Redirects to `/gaming/pricing` |

The main navigation also links to the About section on the homepage and to a separate interactive 3D map experience.

## How the current flows work

### Session request

1. Select a gaming zone and station type.
2. Choose the station count, number of players, date, time, and duration.
3. Review the live hourly/package estimate and any eligible Room 01 group discount.
4. Submit to view a request summary, then email SSPIRE to confirm station availability.

The request summary is generated in the browser. It is **not a confirmed reservation** and is not saved to a server or database. The reference shown on screen is not a persisted booking ID.

### Contact form

The form validates the visitor’s name, email, subject, and message, then opens a prefilled email draft addressed to **[samsul261103@gmail.com](mailto:samsul261103@gmail.com)**. The site does not send or store the message itself; the visitor must send it from their email application.

### Login and dashboard

The login/register and dashboard pages are currently interface demonstrations. The forms do not authenticate a real user, create a persistent account, or load stored booking history.

## Technology

- **Next.js 16** — App Router and page rendering
- **React 19** and **TypeScript**
- **Tailwind CSS 4** — responsive styling and theme tokens
- **React Hook Form** and **Zod** — client-side form state and validation
- **Lucide React** — interface icons
- **Motion** — interface animation
- **Sonner** — toast messages
- **Local images and fonts** — stored/referenced from the project assets and installed font packages

## Run locally

### Requirements

- Node.js **20.9.0 or newer**
- npm

### Install and start the development server

```bash
git clone https://github.com/SSAShawon/sspire.git
cd sspire
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in a browser.

### Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run lint` | Run ESLint |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build (run `npm run build` first) |

There is no automated test script in `package.json` at this time.

## Where to update the content

Most visitor-facing data is centralized so the site can stay consistent:

| Content | Source |
| --- | --- |
| Venue name, city, hours, email; rooms, stations, game catalogue, gaming rates and packages | [`src/config/gaming-data.ts`](src/config/gaming-data.ts) |
| Fit equipment and Eats menu categories/items/prices | [`src/config/service-data.ts`](src/config/service-data.ts) |
| Price formatting, duration labels, group-discount lookup, and quote calculations | [`src/lib/pricing.ts`](src/lib/pricing.ts) |
| Shared TypeScript data shapes | [`src/types/index.ts`](src/types/index.ts) |
| App routes and page layouts | [`src/app/`](src/app/) |
| Reusable page and feature components | [`src/components/`](src/components/) |
| Site images | [`public/images/`](public/images/) |

When changing a rate, update `PRICING_PLANS` rather than editing a pricing card or booking display in isolation. The pricing page and booking calculator both read from the shared data and helpers.

## Current implementation notes

- Gaming rates, Fit equipment, and Eats menu data are stored in source files. There is currently no admin panel or persistent shared content-management system.
- There is no wired-up booking API, database persistence, payment processing, or food-ordering backend in the current app.
- `better-auth` and `mongoose` are listed as dependencies, but the current UI flows do not connect them to a working authentication or database service.
- The contact form uses the visitor’s email application through `mailto:`; it does not submit to a server.
- Fit is described as free for gaming members; the page does not claim a separate booking process or confirm real-time availability.
- Eats imagery is illustrative and the menu does not accept orders.

---

<p align="center">
  <strong>SSPIRE · Khulna, Bangladesh</strong><br />
  Venue inquiries: <a href="mailto:samsul261103@gmail.com">samsul261103@gmail.com</a>
</p>
