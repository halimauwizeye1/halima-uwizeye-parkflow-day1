import React from "react";
import StatCard from "../components/StatCard";
import StatusBadge from "../components/StatusBadge";
import { getSlotCounts } from "../utils/parking";

export default function Dashboard({ slots, sessions, setPage }) {
  const counts = getSlotCounts(slots);
  const parked = sessions.filter((session) => session.status === "Active").length;
  const recent = [...sessions].slice(-5).reverse();
  return (
    <div className="dashboard-page">
      <div className="welcome-strip"><div><span className="eyebrow">GOOD DAY, JOHN</span><h2>Welcome to ParkFlow 👋</h2><p>Here is what's happening at your parking lot today.</p></div><div className="location-pill">⌖ &nbsp; Kigali City Parking Lot A</div></div>
      <div className="stats-grid">
        <StatCard label="Total slots" value={counts.total} icon="P" tone="blue" />
        <StatCard label="Available slots" value={counts.available} icon="✓" tone="green" />
        <StatCard label="Occupied slots" value={counts.occupied} icon="🚘" tone="red" />
        <StatCard label="Parked vehicles" value={parked} icon="🚗" tone="mint" />
      </div>
      <div className="quick-actions">
        <button className="quick-action entry-action" onClick={() => setPage("entry")}><span>🚘</span><b>Vehicle entry</b><small>Register incoming vehicle</small></button>
        <button className="quick-action exit-action" onClick={() => setPage("sessions")}><span>🚙</span><b>Vehicle exit</b><small>Complete a parking session</small></button>
      </div>
      <section className="panel recent-panel">
        <div className="section-heading"><div><h2>Recent activity</h2><p>Latest vehicle entries in this parking lot</p></div><button className="text-button" onClick={() => setPage("sessions")}>View all →</button></div>
        {recent.length ? <div className="table-scroll"><table><thead><tr><th>Vehicle</th><th>Ticket</th><th>Parking slot</th><th>Entry time</th><th>Status</th></tr></thead><tbody>
          {recent.map((session) => <tr key={session.id}><td><span className="vehicle-mini">🚗</span><strong>{session.plate}</strong><small>{session.type}</small></td><td>{session.id}</td><td>{session.slot}</td><td>{session.enteredAt}</td><td><StatusBadge status={session.status} /></td></tr>)}
        </tbody></table></div> : <div className="empty-state">No recent parking activity yet.</div>}
      </section>
    </div>
  );
}
