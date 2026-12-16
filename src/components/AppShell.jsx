
import React from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";

const pageInfo = {
  dashboard: ["Dashboard", "Overview of parking activity"],
  slots: ["Parking slots", "View and manage parking space availability"],
  entry: ["Vehicle entry", "Register a vehicle and assign an available slot"],
  sessions: ["Active sessions", "Find and manage vehicles currently parked"],
  reports: ["Reports", "Review parking activity and export report data"],
  settings: ["Settings", "Manage your ParkFlow preferences"]
};

export default function AppShell({
  page,
  setPage,
  children,
  menuOpen,
  setMenuOpen,
  userName
}) {
  const [title, subtitle] = pageInfo[page] || pageInfo.dashboard;

  return (
    <div className="app-shell">
      <Sidebar
        page={page}
        setPage={setPage}
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
      />

      <main className="main-area">
        <Header
          title={title}
          subtitle={subtitle}
          onMenu={() => setMenuOpen(!menuOpen)}
          userName={userName}
        />

        <div className="page-content">{children}</div>

        <footer className="footer">
          © 2026 ParkFlow Parking Management
          <span>Prototype · Mock data</span>
        </footer>
      </main>
    </div>
  );
}
