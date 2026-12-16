
# ParkFlow – Parking Management Platform

A responsive React + Vite frontend prototype developed for the ParkFlow Parking Management practical assessment.

The application uses mock data, React state, and browser localStorage to simulate a parking management system. It does not require a Node.js backend or MySQL database.

## Author

**Name:** Halima Uwizeye

**Project:** ParkFlow – Parking Management Platform

## Technologies Used

- React
- JavaScript
- Vite
- HTML5
- CSS3
- Vitest
- React Testing Library
- Git and GitHub

## Requirements

- Node.js 18 or later
- npm
- Visual Studio Code (recommended)
- Modern web browser

## Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/halimauwizeye1/halima-uwizeye-parkflow-day1.git
```

2. Open the project folder:

```bash
cd halima-uwizeye-parkflow-day1
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL displayed in your terminal.

## Demo Login

The login system is a frontend simulation.

- Enter any non-empty email or phone number.
- Enter any non-empty password.
- When an email address is used, the profile name and avatar initials are generated from the email address.

No real authentication service or backend is connected.

## Main Features

### Dashboard
- Overview of parking activity.
- Parking statistics and summary cards.
- Recent parking activity.
- Quick navigation actions.

### Parking Slots
- Display of parking spaces.
- All, Available, and Occupied filters.
- Parking slot selection.

### Vehicle Entry
- Vehicle registration form.
- Vehicle information validation.
- Duplicate number plate prevention.
- Prevention of assigning occupied parking slots.
- Vehicle photo preview.

### Active Sessions
- View currently parked vehicles.
- Search vehicles by number plate.
- Filter sessions by status.
- Register vehicle exits.

### Vehicle Exit
- Complete active parking sessions.
- Automatically make the previously occupied parking slot available.

### Reports
- Parking activity summaries.
- Date and parking lot filters.
- Search functionality.
- CSV report export.

### Settings
- Parking management preferences.
- Responsive navigation.

### Data Persistence
- Browser localStorage saves prototype data.
- Parking slots and vehicle sessions remain available after refreshing the browser.

## Testing

Run automated tests:

```bash
npm test
```

The project includes three automated unit tests covering:

1. Parking slot statistics.
2. Duplicate active vehicle registration prevention.
3. CSV report export.

## Production Build

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Project Structure

```text
ParkFlow_Day1/
├── .github/
│   └── workflows/
│       └── ci.yml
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
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── README.md

```

## Assessment Notes

- The application is a frontend prototype.
- Mock data and React state are used to simulate parking management operations.
- No backend or database is included.
- The interface uses a deep navy, teal, green, light grey, and white colour palette.
- The design is responsive and supports different screen sizes.

## Project Links

**GitHub Repository:**

https://github.com/halimauwizeye1/halima-uwizeye-parkflow-day1

**Live Application:**

[ParkFlow Live Application](https://halimaparkflow.netlify.app)

## Testing Evidence

- Automated tests: Three tests previously passed.
- Production build: Previously completed successfully.
- Screenshots of final testing and application demonstration: To be added.

