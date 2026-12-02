# YatriCabs

A cab-booking site for a one-way intercity taxi operator running in six cities in Uttar Pradesh: Lucknow, Ayodhya, Gorakhpur, Varanasi, Prayagraj and Kanpur.

> Despite the folder name there is **no Redux and no Next.js** here. This is a Vite + React Router app; `next-themes` is the theming library, not the framework.

## What the app does

### Booking

Three services, each a tab on the hero card:

| Tab | Collects |
|---|---|
| **Outstation** | One-way or round trip, from/to city, car class, pickup date & time, return date (round trips only) |
| **Local** | City, hourly package (4 / 8 / 12 hr), car class, pickup address, date & time |
| **Airport** | To or from airport, airport city, address, optional flight number, date & time |

As you fill in a form the **fare estimate updates live** — the total stays visible, with the itemised lines, GST and the charges that are *not* covered tucked behind a "Breakdown" disclosure.

Booking is two steps: trip details on the card, then a dialog for your name and number, then a confirmation carrying a booking reference. No payment is taken, no card details are stored, and there is no account to create.

### Validation

- Cities come from a searchable list limited to the six served — "Allahabad" finds Prayagraj, and unserved or same-city routes are rejected
- Past dates are blocked and pickup must be at least 2 hours ahead
- Round trips require a return date on or after pickup; the field exists only then
- Indian 10-digit mobile format is enforced

### Fares

Rates live in one module, so the rate card on the page and the fare in the booking form can never disagree.

- **Outstation** — per-km by car class, with a minimum chargeable distance and a per-night driver allowance on round trips
- **Local** — flat package prices plus published extra-km and extra-hour rates
- **Airport** — a flat transfer fare per city per car class
- GST is shown separately, and tolls, state taxes, night allowance, waiting and extra stops are named as excluded rather than left to surprise you

### The rest of the home page

- **Why book with us** — three differentiators plus the operational detail behind them
- **How booking works** — four steps, from picking a route to paying at the end
- **Published tariff** — all three rate cards, plus an explicit "what the fare covers / what it doesn't" pair
- **Where we operate** — the six cities with their airports, and all 15 intercity routes with distances, indicative sedan fares and drive times
- **Reviews** — including one that isn't five stars
- **FAQ** — 12 questions on cancellation, exclusions, billing and payment
- **App and driver partner** — text-yourself-the-app-link field and a partner pitch

### Other pages

`/driver-partner` carries the pitch, the vehicle requirements and a validated application form. `/terms`, `/privacy` and `/refunds` hold the policies. An unmatched URL gets a 404 that suggests where you probably meant to go.

### Behaviour

- Light and dark themes follow the OS, with a header toggle. The theme is applied before first paint, so there is no flash of the wrong one on load.
- Sticky header with in-page navigation, a mobile sheet menu, and back-to-top
- Responsive: wide tables scroll in place, the outstation rate card stacks on phones
- Labelled fields, announced errors, named icon-only controls, and `prefers-reduced-motion` honoured

## Tech stack

| Layer | Technology |
|---|---|
| Language | TypeScript |
| Framework | React 18 |
| Build | Vite 5, with route-level code splitting and vendor chunks |
| Styling | Tailwind CSS, `tailwind-merge`, `class-variance-authority`, `clsx` |
| Components | shadcn/ui on Radix UI |
| Routing | `react-router-dom` |
| Forms | `react-hook-form` with `zod` via `@hookform/resolvers` |
| Theming | `next-themes` (class strategy) |
| Toasts & icons | `sonner`, `lucide-react` |
| Server state | `@tanstack/react-query` (provider mounted, unused so far) |

## Running it

Node.js 18 or newer. No environment variables or keys are needed.

```bash
npm install
npm run dev      # http://localhost:8080
npm run build    # production bundle into dist/
npm run preview  # serve the built bundle
npm run lint     # ESLint
```

## Before going live

- **Confirm the tariff.** Rates are plausible but invented. The hatchback was set below the sedan (it had matched it while being sold as the budget option) and a tempo-traveller class was added to match the copy. Minimums, allowances, package prices and the cancellation fee all need real numbers.
- Policy pages carry a visible "template content" notice and need a lawyer
- Add a self-hosted 1200×630 `og:image`; the tags are absent on purpose because the originals pointed at a third-party builder's logo
- Footer socials point at platform home pages, and app-store buttons link to store searches, since there is no published listing yet
- `lovable-tagger` still stamps `data-lov-*` attributes on the dev DOM. It is excluded from production builds; remove it if you no longer sync to Lovable.
