import React, { useState } from "react";
export default function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [compact, setCompact] = useState(false);
  return <section className="panel settings-panel"><div className="section-heading"><div><h2>Application settings</h2><p>Preferences for your ParkFlow attendant workspace.</p></div></div><div className="setting-row"><div><strong>Session notifications</strong><p>Show confirmation messages after vehicle registration and exit.</p></div><label className="switch"><input type="checkbox" checked={notifications} onChange={e => setNotifications(e.target.checked)} /><span /></label></div><div className="setting-row"><div><strong>Compact data tables</strong><p>Use a tighter row layout when viewing session and report records.</p></div><label className="switch"><input type="checkbox" checked={compact} onChange={e => setCompact(e.target.checked)} /><span /></label></div><div className="settings-note">ParkFlow prototype · Frontend mock data · No backend connected.</div></section>;
}
