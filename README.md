# Updater

> AI-drafted founder updates for early-stage startups.

![Next.js](https://img.shields.io/badge/Next.js-16-0c0a09?style=flat-square&logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-4-38bdf8?style=flat-square&logo=tailwindcss&logoColor=white)
![Status](https://img.shields.io/badge/status-MVP-f59e0b?style=flat-square)

Updater turns Stripe, Mercury, and Rippling data into the four-paragraph monthly update your LPs actually want to read. Pick a tone, toggle which sections to include, and ship.

## Run locally

```bash
npm install
npm run dev -- -p 3003
```

Then open [http://localhost:3003](http://localhost:3003).

```bash
npm run build && npm start -- -p 3003
```

## Routes

| Path        | What it is                                                                 |
| ----------- | -------------------------------------------------------------------------- |
| `/`         | Metrics dashboard — MRR, ARR, burn, runway, cash, team with sparklines, plus 7 month-over-month milestones and the big "Draft this month's update" CTA. |
| `/draft`    | The fully-written investor update with tone toggles (Concise / Detailed / Punchy / Vulnerable), per-section toggles, regenerate, copy, and a slide-in send panel for the 12 LPs. |
| `/history`  | A 13-row table of past updates with open rate, replies, and status pills. Click a row for the full sent text in a slide-in panel. |

## Stack

- Next.js 16 App Router (React 19)
- TypeScript
- Tailwind CSS 4
- Framer Motion for entrance + panel transitions
- lucide-react for icons
- next/font (Inter, Space Grotesk, JetBrains Mono)

## Screenshots

![Hero](./public/screenshots/hero.png)
![Dashboard](./public/screenshots/dashboard.png)
![Detail](./public/screenshots/detail.png)

## Design tokens

| Token       | Value     |
| ----------- | --------- |
| `--bg`      | `#fafaf9` |
| `--bg-elev` | `#ffffff` |
| `--border`  | `#e7e5e4` |
| `--text`    | `#0c0a09` |
| `--text-mute` | `#57534e` |
| `--accent`  | `#f59e0b` |

Spacing scale 4–96. Radii 6 / 10 / 16. Motion 200–300ms with `cubic-bezier(0.4, 0, 0.2, 1)`.

## Author

Built by [dimssu](https://github.com/dimssu).
