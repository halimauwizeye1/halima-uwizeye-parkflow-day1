# ParkFlow – Parking Management Platform

A responsive React + Vite frontend prototype based on the supplied ParkFlow UI reference and practical assessment. It uses mock data and browser localStorage; there is no Node.js backend or MySQL database.

## Requirements
- Node.js 18+ and npm
- VS Code (recommended)

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Build and test
```bash
npm test
npm run build
npm run preview
```

## Demo login
The login screen is a frontend simulation. Use any non-empty email/phone and password. The demo account shown after login is **John Peter Son** (Parking Attendant).

## Main features
- Responsive login and attendant dashboard
- Dashboard totals, recent activity and quick actions
- Parking slot grid with All / Available / Occupied filters
- Vehicle entry form with validation, duplicate plate prevention, occupied-slot prevention and photo preview
- Active sessions with plate search and status filters
- Vehicle exit action that frees its parking slot
- Reports with date/lot filters, summary cards, search and CSV export
- Settings page and responsive navigation
- LocalStorage persistence for prototype data
- Two automated unit tests and GitHub Actions checks

## Project structure
```text
ParkFlow_Day1/
├── .github/workflows/ci.yml
├── public/
│   ├── manifest.webmanifest
│   └── icon.svg
├── src/
│   ├── components/
│   │   ├── AppShell.jsx
│   │   ├── Header.jsx
│   │   ├── Sidebar.jsx
│   │   ├── StatCard.jsx
│   │   └── StatusBadge.jsx
│   ├── data/
│   │   └── initialData.js
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Dashboard.jsx
│   │   ├── ParkingSlots.jsx
│   │   ├── VehicleEntry.jsx
│   │   ├── Sessions.jsx
│   │   ├── Reports.jsx
│   │   └── Settings.jsx
│   ├── utils/
│   │   └── parking.js
│   ├── test/
│   │   ├── setup.js
│   │   └── parking.test.js
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
└── README.md
```

## Assessment notes
- Use mock data and React state; no backend/database is included, as required.
- The layout and colour palette follow the supplied ParkFlow reference: deep navy, teal, green, light grey and white.
- Update this README with your own name, GitHub repository URL, test evidence and deployed application URL before submission.
## Author

**Name:** Halima Uwizeye

**Project:** ParkFlow - Parking Management Platform

**GitHub Repository:**
https://github.com/halimauwizeye1/halima-uwizeye-parkflow-day1

**Live Application:** To be added after deployment.

**Testing Evidence:** To be added after successful testing and production build.