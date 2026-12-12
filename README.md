# Hotel POS System

A front-end prototype of a hotel restaurant point-of-sale and operations console: order taking, kitchen display, billing and receipts, menu and staff management, HR/payroll views, role-based permissions and audit log screens.

> **Project type:** UI prototype generated from a design and extended by hand. All data comes from `src/data/mockData.ts`; there is **no backend or database** yet.

## Modules

Dashboard - Orders and order modal - Kitchen (KOT) - Billing and receipt preview - Menu management - Staff management - HRM (attendance, payroll) - Role management - Reports - Settings (with light/dark theme).

## Tech stack

React 18, TypeScript, Vite, Tailwind CSS, Recharts, Framer Motion.

## Getting started

```bash
npm install
npm run dev      # development server
npm run build    # production build
```

## Roadmap

- REST API and PostgreSQL persistence in place of mock data.
- Real authentication and server-enforced role-based access control.
- Automated tests (Vitest + Testing Library).

## License

MIT - see [LICENSE](LICENSE).
