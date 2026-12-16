export const initialSlots = Array.from({ length: 48 }, (_, index) => {
  const number = String(index + 1).padStart(2, "0");
  const occupied = [2, 5, 9, 14, 18, 21, 26, 31, 34, 39, 42, 46, 48, 12, 16, 24, 28, 36, 40, 44].includes(index + 1);
  const plates = {
    2: "RAB 123A", 5: "RHF 456B", 9: "RAC 789C", 14: "RAD 234D",
    18: "RAF 567E", 21: "RAH 890F", 26: "RAJ 123G", 31: "RAK 456H",
    34: "RAL 789J", 39: "RAM 234K", 42: "RAN 567L", 46: "RAP 890M",
    48: "RAQ 123N", 12: "RAR 456P", 16: "RAS 789Q", 24: "RAT 234R",
    28: "RAU 567S", 36: "RAV 890T", 40: "RAW 123U", 44: "RAX 456V"
  };
  return { id: `A${number}`, status: occupied ? "occupied" : "available", plate: plates[index + 1] || "" };
});

export const initialSessions = [
  { id: "TK-1001", plate: "RAB 123A", type: "Car", slot: "A02", enteredAt: "10:11 AM", date: "2026-12-16", status: "Active", lot: "Kigali City Parking Lot A", image: "" },
  { id: "TK-1002", plate: "RAD 456D", type: "SUV", slot: "A05", enteredAt: "12:00 AM", date: "2026-12-16", status: "Active", lot: "Kigali City Parking Lot A", image: "" },
  { id: "TK-1003", plate: "RAC 789C", type: "Car", slot: "A09", enteredAt: "5:00 AM", date: "2026-12-16", status: "Active", lot: "Kigali City Parking Lot A", image: "" }
];
