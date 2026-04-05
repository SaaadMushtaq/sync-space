# SyncSpace

A modern SaaS landing page for **SyncSpace** — a team collaboration platform that brings docs, tasks, and conversations into one seamless workspace. Currently in public beta.

## Overview

SyncSpace is a fully responsive, dark-themed landing page showcasing a team productivity tool. It features animated sections built with Framer Motion and styled with Tailwind CSS v4.

## Tech Stack

- **React 19** — UI library
- **TypeScript** — Type safety
- **Vite** — Build tool & dev server
- **Tailwind CSS v4** — Utility-first styling
- **Framer Motion** — Animations and transitions

## Project Structure

```
src/
├── App.tsx
├── components/
│   ├── Navbar.tsx          # Top navigation bar
│   ├── Hero.tsx            # Hero section with CTA
│   ├── Features.tsx        # Product features grid
│   ├── Pricing.tsx         # Pricing plans (Starter / Pro / Enterprise)
│   ├── Testimonials.tsx    # Customer testimonials
│   ├── Footer.tsx          # Site footer
│   └── BackgroundBlobs.tsx # Decorative background gradients
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm / yarn / pnpm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Starts the dev server at `http://localhost:5173` with Hot Module Replacement.

### Build

```bash
npm run build
```

Compiles TypeScript and bundles the app for production into the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Pricing Plans

| Plan       | Price           | Highlights                                      |
| ---------- | --------------- | ----------------------------------------------- |
| Starter    | Free            | Up to 5 members, 5 GB storage, 7-day history    |
| Pro        | $18/mo per seat | Unlimited members, 100 GB, advanced permissions |
| Enterprise | $48/mo per seat | SSO/SAML, SOC 2 Type II, SLA, on-prem option    |

## Key Features

- **Real-time Sync** — Live workspace updates across the whole team
- **Enterprise Security** — End-to-end encryption, SOC 2 Type II compliance
- **Modular Workspace** — Mix docs, boards, spreadsheets, and chat freely
- Smooth scroll animations powered by Framer Motion
- Fully responsive layout for all screen sizes
