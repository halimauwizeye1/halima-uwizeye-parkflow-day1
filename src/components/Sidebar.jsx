import React from "react";

const items = [
  ["dashboard", "▦", "Dashboard"],
  ["slots", "▤", "Parking slots"],
  ["entry", "＋", "Vehicle entry"],
  ["sessions", "▣", "Active sessions"],
  ["reports", "▥", "Reports"],
  ["settings", "⚙", "Settings"]
];

export default function Sidebar({ page, setPage, open, onClose }) {
  return (
    <>
      {open && <button className="sidebar-scrim" aria-label="Close menu" onClick={onClose} />}
      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="brand-block">
          <div className="brand-mark"><span>🚘</span><b>P</b></div>
          <div className="brand-name">Park<span>Flow</span></div>
          <small>Parking Management Platform</small>
          <em>Manage. Park. Flow.</em>
        </div>
        <nav className="side-nav" aria-label="Main navigation">
          {items.map(([id, icon, label]) => (
            <button key={id} className={page === id ? "nav-item active" : "nav-item"} onClick={() => { setPage(id); onClose(); }}>
              <span className="nav-icon">{icon}</span>{label}
            </button>
          ))}
        </nav>
        <div className="sidebar-foot">PARKFLOW <span>•</span> ATTENDANT</div>
      </aside>
    </>
  );
}
