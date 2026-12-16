import { describe, expect, it } from "vitest";
import { getSlotCounts, normalizePlate, validateVehicle, makeCsv } from "../utils/parking";

describe("ParkFlow parking utilities", () => {
  it("counts total, available and occupied parking slots", () => {
    const result = getSlotCounts([
      { id: "A01", status: "available" },
      { id: "A02", status: "occupied" },
      { id: "A03", status: "available" }
    ]);
    expect(result).toEqual({ total: 3, available: 2, occupied: 1 });
  });

  it("prevents duplicate active vehicle registration", () => {
    const sessions = [{ plate: "RAB 123A", status: "Active" }];
    const slots = [{ id: "A01", status: "available" }];
    expect(validateVehicle({ plate: "rab 123a", type: "Car", slot: "A01" }, sessions, slots))
      .toBe("This vehicle is already registered in an active session.");
  });

  it("exports report rows as CSV", () => {
    const csv = makeCsv([{ id: "TK-1", plate: "RAB 123A", type: "Car", slot: "A01", enteredAt: "9:00 AM", status: "Active", lot: "Lot A" }]);
    expect(csv).toContain('"Ticket","Plate number"');
    expect(csv).toContain('"TK-1","RAB 123A"');
  });
});
