import React, { useEffect, useState } from "react";
import AppShell from "./components/AppShell";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ParkingSlots from "./pages/ParkingSlots";
import VehicleEntry from "./pages/VehicleEntry";
import Sessions from "./pages/Sessions";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import { initialSessions, initialSlots } from "./data/initialData";
import { normalizePlate, validateVehicle } from "./utils/parking";

function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch { return fallback; }
}

export default function App() {
  const [loggedIn, setLoggedIn] = useState(() => readStorage("parkflow_logged_in", false));
  const [userName, setUserName] = useState(() => readStorage("parkflow_user_name", "ParkFlow Attendant"));
  const [page, setPage] = useState("dashboard");
  const [menuOpen, setMenuOpen] = useState(false);
  const [slots, setSlots] = useState(() => readStorage("parkflow_slots", initialSlots));
  const [sessions, setSessions] = useState(() => readStorage("parkflow_sessions", initialSessions));
  const [selectedSlot, setSelectedSlot] = useState("");
  const [toast, setToast] = useState("");

  useEffect(() => { localStorage.setItem("parkflow_slots", JSON.stringify(slots)); }, [slots]);
  useEffect(() => { localStorage.setItem("parkflow_sessions", JSON.stringify(sessions)); }, [sessions]);
  useEffect(() => { localStorage.setItem("parkflow_logged_in", JSON.stringify(loggedIn)); }, [loggedIn]);

  function notify(message) {
    setToast(message);
    window.clearTimeout(notify.timer);
    notify.timer = window.setTimeout(() => setToast(""), 3200);
  }

  function registerVehicle(details) {
    const error = validateVehicle(details, sessions, slots);
    if (error) return { error };
    const now = new Date();
    const enteredAt = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const newSession = {
      id: `TK-${Date.now().toString().slice(-6)}`,
      plate: normalizePlate(details.plate),
      type: details.type,
      slot: details.slot,
      enteredAt,
      date: now.toISOString().slice(0, 10),
      status: "Active",
      lot: "Kigali City Parking Lot A",
      phone: details.phone,
      image: details.image
    };
    setSessions(current => [...current, newSession]);
    setSlots(current => current.map(slot => slot.id === details.slot ? { ...slot, status: "occupied", plate: newSession.plate } : slot));
    setPage("sessions");
    notify(`Vehicle ${newSession.plate} registered successfully.`);
    return { success: true };
  }

  function exitVehicle(sessionId) {
    const session = sessions.find(s => s.id === sessionId);
    if (!session || session.status !== "Active") return;
    setSessions(current => current.map(s => s.id === sessionId ? { ...s, status: "Completed" } : s));
    setSlots(current => current.map(s => s.id === session.slot ? { ...s, status: "available", plate: "" } : s));
    notify(`Vehicle ${session.plate} has exited. Slot ${session.slot} is now available.`);
  }

 if (!loggedIn) return (
  <Login onLogin={(identity) => {
    const name = identity.includes("@")
      ? identity.split("@")[0].split(/[._-]/).map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ")
      : "ParkFlow Attendant";

    setUserName(name);
    localStorage.setItem("parkflow_user_name", JSON.stringify(name));
    setLoggedIn(true);
    notify(`Welcome, ${name}!`);
  }} />
);

  let content;
  switch (page) {
    case "slots": content = <ParkingSlots slots={slots} onSelectSlot={(slot) => { setSelectedSlot(slot); setPage("entry"); }} />; break;
    case "entry": content = <VehicleEntry slots={slots} sessions={sessions} selectedSlot={selectedSlot} onRegister={registerVehicle} />; break;
    case "sessions": content = <Sessions sessions={sessions} onExit={exitVehicle} />; break;
    case "reports": content = <Reports sessions={sessions} slots={slots} />; break;
    case "settings": content = <Settings />; break;
    default: content = <Dashboard slots={slots} sessions={sessions} setPage={setPage} />;
  }
return (
  <>
    <AppShell
      page={page}
      setPage={setPage}
      menuOpen={menuOpen}
      setMenuOpen={setMenuOpen}
      userName={userName}
    >
      {content}
    </AppShell>

    {toast && (
      <div className="toast" role="status">
        ✓ &nbsp; {toast}
      </div>
    )}
  </>
);
}
