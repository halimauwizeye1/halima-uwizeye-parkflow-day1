import React, { useMemo, useState } from "react";

export default function VehicleEntry({ slots, sessions, onRegister, selectedSlot }) {
  const [plate, setPlate] = useState("");
  const [type, setType] = useState("Car");
  const [phone, setPhone] = useState("");
  const [slot, setSlot] = useState(selectedSlot || "");
  const [photo, setPhoto] = useState("");
  const [error, setError] = useState("");
  const availableSlots = useMemo(() => slots.filter(s => s.status === "available"), [slots]);

  function handlePhoto(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) { setError("Please choose an image file."); return; }
    const reader = new FileReader();
    reader.onload = () => setPhoto(String(reader.result));
    reader.readAsDataURL(file);
  }

  function submit(event) {
    event.preventDefault();
    const result = onRegister({ plate, type, phone, slot, image: photo });
    if (result?.error) setError(result.error);
    else { setPlate(""); setPhone(""); setType("Car"); setSlot(""); setPhoto(""); setError(""); }
  }

  return (
    <div className="entry-layout">
      <section className="panel form-panel">
        <div className="section-heading"><div><h2>Vehicle entry registration</h2><p>Enter vehicle details and assign an available parking space.</p></div><span className="step-chip">NEW ENTRY</span></div>
        <form onSubmit={submit} className="vehicle-form">
          <div className="form-grid">
            <label className="field full"><span>Vehicle plate number <b>*</b></span><input value={plate} onChange={e => setPlate(e.target.value.toUpperCase())} placeholder="e.g. RAB 123A" required /></label>
            <label className="field"><span>Vehicle type <b>*</b></span><select value={type} onChange={e => setType(e.target.value)} required><option>Car</option><option>SUV</option><option>Sedan</option><option>Pickup</option><option>Motorcycle</option><option>Van</option><option>Truck</option></select></label>
            <label className="field"><span>Customer phone number</span><input value={phone} onChange={e => setPhone(e.target.value)} placeholder="+250 7XX XXX XXX" inputMode="tel" /></label>
            <label className="field full"><span>Parking slot <b>*</b></span><select value={slot} onChange={e => setSlot(e.target.value)} required><option value="">Choose available slot</option>{availableSlots.map(s => <option key={s.id} value={s.id}>{s.id} — Available</option>)}</select></label>
          </div>
          <div className="field photo-field"><span>Vehicle photo <small>(optional)</small></span><div className="photo-row">{photo ? <img className="photo-preview" src={photo} alt="Selected vehicle preview" /> : <div className="photo-placeholder">🚘<small>Photo preview</small></div>}<label className="upload-box"><span>▧</span><b>Upload photo</b><small>JPG, PNG or WEBP</small><input type="file" accept="image/*" onChange={handlePhoto} /></label>{photo && <button type="button" className="text-button remove-photo" onClick={() => setPhoto("")}>Remove photo</button>}</div></div>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="form-actions"><button type="reset" className="secondary-button" onClick={() => {setPlate("");setPhone("");setSlot("");setPhoto("");setError("");}}>Clear form</button><button className="primary-button" type="submit">✓ &nbsp; Register vehicle</button></div>
        </form>
      </section>
      <aside className="entry-aside"><div className="aside-icon">P</div><h3>Ready for a new arrival?</h3><p>Check that the vehicle plate is correct and the selected parking space is available before registering.</p><div className="aside-stat"><strong>{availableSlots.length}</strong><span>available spaces</span></div><div className="aside-stat"><strong>{sessions.filter(s => s.status === "Active").length}</strong><span>active sessions</span></div></aside>
    </div>
  );
}
