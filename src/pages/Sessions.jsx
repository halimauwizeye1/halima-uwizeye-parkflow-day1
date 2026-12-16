import React, { useMemo, useState } from "react";
import StatusBadge from "../components/StatusBadge";

export default function Sessions({ sessions, onExit }) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const filtered = useMemo(() => sessions.filter(s => (status === "all" || s.status.toLowerCase() === status) && `${s.plate} ${s.id} ${s.slot}`.toLowerCase().includes(search.toLowerCase())), [sessions, search, status]);
  return (
    <section className="panel">
      <div className="section-heading"><div><h2>Active parking sessions</h2><p>Search vehicle registrations and manage parking exits.</p></div><span className="count-pill">{sessions.filter(s => s.status === "Active").length} active</span></div>
      <div className="list-toolbar"><label className="search-box">⌕ <input aria-label="Search active sessions" placeholder="Search plate number or ticket..." value={search} onChange={e => setSearch(e.target.value)} /></label><select aria-label="Filter session status" value={status} onChange={e => setStatus(e.target.value)}><option value="all">All statuses</option><option value="active">Active</option><option value="completed">Completed</option></select></div>
      <div className="session-list">{filtered.map(session => <article className="session-card" key={session.id}><div className="session-car">{session.image ? <img src={session.image} alt="Vehicle" /> : <span>🚘</span>}</div><div className="session-info"><small>Ticket / {session.id}</small><h3>{session.plate}</h3><p>{session.type} <span>•</span> Slot {session.slot}</p></div><div className="session-time"><small>Entry time</small><strong>{session.enteredAt}</strong><StatusBadge status={session.status} /></div><div className="session-action">{session.status === "Active" ? <button className="exit-button" onClick={() => onExit(session.id)}>Vehicle exit</button> : <span className="completed-label">Session closed</span>}</div></article>)}</div>
      {!filtered.length && <div className="empty-state">No sessions match your search. Try clearing the search or changing the status filter.</div>}
    </section>
  );
}
