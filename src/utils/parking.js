export function getSlotCounts(slots) {
  const available = slots.filter((slot) => slot.status === "available").length;
  const occupied = slots.filter((slot) => slot.status === "occupied").length;
  return { total: slots.length, available, occupied };
}

export function normalizePlate(plate) {
  return plate.trim().toUpperCase().replace(/\s+/g, " ");
}

export function validateVehicle({ plate, type, slot }, sessions, slots) {
  if (!plate?.trim()) return "Enter a vehicle registration number.";
  if (!type) return "Select a vehicle type.";
  if (!slot) return "Select an available parking slot.";
  const normalized = normalizePlate(plate);
  if (sessions.some((session) => normalizePlate(session.plate) === normalized && session.status === "Active")) {
    return "This vehicle is already registered in an active session.";
  }
  const selected = slots.find((item) => item.id === slot);
  if (!selected || selected.status !== "available") return "That parking slot is no longer available.";
  return "";
}

export function makeCsv(rows) {
  const headers = ["Ticket", "Plate number", "Vehicle type", "Parking slot", "Entry time", "Status", "Parking lot"];
  const values = rows.map((row) => [row.id, row.plate, row.type, row.slot, row.enteredAt, row.status, row.lot]);
  return [headers, ...values]
    .map((line) => line.map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`).join(","))
    .join("\n");
}
