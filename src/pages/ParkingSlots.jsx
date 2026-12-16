import React, { useMemo, useState } from "react";
import StatusBadge from "../components/StatusBadge";

export default function ParkingSlots({ slots, onSelectSlot }) {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const filtered = useMemo(() => slots.filter((slot) => (filter === "all" || slot.status === filter) && slot.id.toLowerCase().includes(search.toLowerCase())), [slots, filter, search]);
  const counts = { available: slots.filter(s => s.status === "available").length, occupied: slots.filter(s => s.status === "occupied").length };
  return (
    <section className="panel slots-panel">
      <div className="section-heading slots-heading"><div><h2>Parking slots</h2><p>Tap an available space to start vehicle registration.</p></div><div className="location-pill">⌖ &nbsp; Kigali City Parking Lot A</div></div>
      <div className="slot-toolbar"><div className="legend"><span><i className="dot available-dot" />Available ({counts.available})</span><span><i className="dot occupied-dot" />Occupied ({counts.occupied})</span><span><i className="dot selected-dot" />Selected</span></div><div className="slot-controls"><input aria-label="Search slot" placeholder="Search slot..." value={search} onChange={e => setSearch(e.target.value)} /><select aria-label="Filter slots" value={filter} onChange={e => setFilter(e.target.value)}><option value="all">All slots</option><option value="available">Available</option><option value="occupied">Occupied</option></select></div></div>
      <div className="slot-grid">{filtered.map((slot) => <button key={slot.id} disabled={slot.status === "occupied"} onClick={() => onSelectSlot(slot.id)} className={`slot-card ${slot.status}`} title={slot.status === "occupied" ? `${slot.id} occupied by ${slot.plate}` : `Select ${slot.id}`}><strong>{slot.id}</strong><span>{slot.status === "available" ? "Available" : slot.plate}</span><StatusBadge status={slot.status} /></button>)}</div>
      {!filtered.length && <div className="empty-state">No parking slots match your search.</div>}
    </section>
  );
}
