
import React from "react";

export default function Header({
  title,
  subtitle,
  onMenu,
  userName = "ParkFlow Attendant"
}) {
  const initials = userName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map(word => word.charAt(0).toUpperCase())
    .join("");

  return (
    <header className="topbar">
      <button
        className="menu-toggle"
        onClick={onMenu}
        aria-label="Open navigation"
      >
        ☰
      </button>

      <div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>

      <div className="profile">
        <div className="avatar">{initials}</div>

        <div>
          <strong>{userName}</strong>
          <small>Parking attendant</small>
        </div>

        <span className="profile-chevron">⌄</span>
      </div>
    </header>
  );
}
