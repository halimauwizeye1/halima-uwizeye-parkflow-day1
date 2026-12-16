import React, { useMemo, useState } from "react";
import StatCard from "../components/StatCard";
import { makeCsv } from "../utils/parking";

export default function Reports({ sessions, slots }) {
  const [search, setSearch] = useState("");
  const [lot, setLot] = useState("all");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const filtered = useMemo(() => sessions.filter(s => (lot === "all" || s.lot === lot) && (!from || s.date >= from) && (!to || s.date <= to) && `${s.plate} ${s.id} ${s.slot}`.toLowerCase().includes(search.toLowerCase())), [sessions, lot, from, to, search]);
  const active = filtered.filter(s => s.status === "Active").length;
  const occupiedPercent = slots.length ? Math.round((slots.filter(s => s.status === "occupied").length / slots.length) * 100) : 0;
  function exportCsv() {
    const blob = new Blob([makeCsv(filtered)], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url; link.download = "parkflow-report.csv"; link.click();
    URL.revokeObjectURL(url);
  }
  return (
    <div className="reports-page">
      <section className="panel filters-panel"><div className="section-heading"><div><h2>Report filters</h2><p>Choose a date range and parking lot.</p></div></div><div className="report-filters"><label className="field"><span>From date</span><input type="date" value={from} onChange={e => setFrom(e.target.value)} /></label><label className="field"><span>To date</span><input type="date" value={to} onChange={e => setTo(e.target.value)} /></label><label className="field"><span>Parking lot</span><select value={lot} onChange={e => setLot(e.target.value)}><option value="all">All parking lots</option><option value="Kigali City Parking Lot A">Kigali City Parking Lot A</option></select></label><button className="secondary-button filter-reset" onClick={() => {setFrom("");setTo("");setLot("all");setSearch("");}}>Reset filters</button></div></section>
      <div className="stats-grid report-stats"><StatCard label="Total sessions" value={filtered.length} icon="▣" tone="blue" /><StatCard label="Active sessions" value={active} icon="✓" tone="green" /><StatCard label="Available spaces" value={slots.filter(s => s.status === "available").length} icon="P" tone="mint" /><StatCard label="Occupied spaces" value={`${occupiedPercent}%`} icon="↗" tone="red" /></div>
      <section className="panel"><div className="section-heading"><div><h2>Report data</h2><p>Parking session records matching your filters.</p></div><button className="primary-button export-button" onClick={exportCsv}>↓ &nbsp; Export CSV</button></div><div className="list-toolbar"><label className="search-box">⌕ <input aria-label="Search report records" placeholder="Search records..." value={search} onChange={e => setSearch(e.target.value)} /></label><span className="muted small-text">{filtered.length} records</span></div><div className="table-scroll"><table><thead><tr><th>Ticket</th><th>Plate number</th><th>Type</th><th>Slot</th><th>Entry time</th><th>Status</th></tr></thead><tbody>{filtered.map(s => <tr key={s.id}><td>{s.id}</td><td><strong>{s.plate}</strong></td><td>{s.type}</td><td>{s.slot}</td><td>{s.enteredAt}</td><td><span className={`status-badge ${s.status.toLowerCase()}`}>{s.status}</span></td></tr>)}</tbody></table></div>{!filtered.length && <div className="empty-state">No records match the selected filters.</div>}</section>
    </div>
  );
}
