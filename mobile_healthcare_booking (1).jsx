import React, { useState, useMemo } from "react";

const USER_TYPES = [
  { id: "professional", label: "Busy Urban Professional" },
  { id: "mother", label: "Pregnant Woman / Mother with a Young Child" },
];

const SERVICES = [
  { id: "acute", label: "Acute Issues", specialist: "General", allowed: ["professional", "mother"] },
  { id: "prescription", label: "Prescription for Medication", specialist: "General", allowed: ["professional", "mother"] },
  { id: "certificates", label: "Certificates / Sick Leave / Reports / Discharges", specialist: "General", allowed: ["professional", "mother"] },
  { id: "quick", label: "Quick Consultation", specialist: "General", allowed: ["professional", "mother"] },
  { id: "check", label: "Check-up", specialist: "General", allowed: ["professional", "mother"] },
  { id: "vax", label: "Vaccination", specialist: "General", allowed: ["professional", "mother"] },
  { id: "preg", label: "Pregnancy Care", specialist: "Gynecologist", allowed: ["mother"] },
  { id: "pedi", label: "Pediatric Visit (for child)", specialist: "Pediatrician", allowed: ["mother"] },
];

const LOCATIONS = [
  { id: "loc1", name: "Mobile Clinic - Prague 1 (Old Town)", distance: "1.2 km", services: ["General"], hours: "Mon–Fri 08:00–16:00" },
  { id: "loc2", name: "Mobile Clinic - Prague 2 (Vinohrady)", distance: "2.5 km", services: ["General", "Gynecologist"], hours: "Mon–Sat 09:00–18:00" },
  { id: "loc3", name: "Mobile Clinic - Prague 3 (Žižkov)", distance: "3.0 km", services: ["General", "Pediatrician"], hours: "Mon–Fri 10:00–14:00" },
  { id: "loc4", name: "Mobile Clinic - Prague 5 (Smíchov)", distance: "4.0 km", services: ["General"], hours: "Mon–Fri 09:00–15:00" },
  { id: "loc5", name: "Mobile Clinic - Prague 6 (Bubeneč)", distance: "5.0 km", services: ["General"], hours: "Mon–Fri 08:00–16:00" },
];

const DOCTORS = [
  { id: "d1", name: "Dr. Anna Miller", spec: "General" },
  { id: "d2", name: "Dr. Peter Smith", spec: "Pediatrician" },
  { id: "d3", name: "Dr. Kate Brown", spec: "Gynecologist" },
];

function generateCalendar() {
  const days = {};
  const today = new Date();
  for (let i = 0; i < 30; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    const key = date.toISOString().slice(0, 10);
    days[key] = [];
    for (let h = 8; h <= 17; h++) {
      for (let m of ["00", "30"]) {
        const time = `${String(h).padStart(2, "0")}:${m}`;
        days[key].push({ time, available: Math.random() > 0.2 });
      }
    }
  }
  return days;
}

export default function MobileHealthcareBooking() {
  const [step, setStep] = useState(1);
  const [userType, setUserType] = useState(null);
  const [service, setService] = useState(null);
  const [location, setLocation] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [assignedDoctor, setAssignedDoctor] = useState(null);
  const [patientName, setPatientName] = useState("");
  const [birthNumber, setBirthNumber] = useState("");
  const calendar = useMemo(() => generateCalendar(), []);

  const filteredServices = SERVICES.filter((s) => s.allowed.includes(userType));

  function next() { setStep((s) => s + 1); }
  function prev() { setStep((s) => s - 1); }

  function confirmBooking() {
    const specialist = SERVICES.find((x) => x.id === service)?.specialist;
    let doc = DOCTORS.find((d) => d.spec === specialist) || DOCTORS[0];
    setAssignedDoctor(doc);
    next();
  }

  function formatDate(d) {
    return new Date(d + "T00:00:00").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6 flex items-start justify-center">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-md p-6">
        <h1 className="text-2xl font-semibold mb-4">Mobile Health Center — Booking</h1>

        {step === 1 && (
          <div>
            <h2 className="text-lg font-medium mb-2">Who are you?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {USER_TYPES.map((t) => (
                <button key={t.id} onClick={() => { setUserType(t.id); next(); }} className="p-4 border rounded hover:shadow-sm text-left">
                  <div className="font-medium">{t.label}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="text-lg font-medium mb-2">What do you need?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {filteredServices.map((s) => (
                <div key={s.id} className="p-3 border rounded flex justify-between">
                  <div>
                    <div className="font-medium">{s.label}</div>
                    <div className="text-sm text-gray-500">Specialist: {s.specialist}</div>
                  </div>
                  <button onClick={() => { setService(s.id); next(); }} className="px-3 py-2 bg-blue-600 text-white rounded">Select</button>
                </div>
              ))}
            </div>
            <button onClick={prev} className="mt-4 px-3 py-2 border rounded">Back</button>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="text-lg font-medium mb-2">Choose a location</h2>
            <div className="grid grid-cols-1 gap-3">
              {LOCATIONS.map((loc) => (
                <div key={loc.id} className="p-3 border rounded flex justify-between">
                  <div>
                    <div className="font-medium">{loc.name} <span className="text-sm text-gray-500">({loc.distance})</span></div>
                    <div className="text-sm text-gray-500">Services: {loc.services.join(", ")}</div>
                    <div className="text-sm text-gray-400">{loc.hours}</div>
                  </div>
                  <button onClick={() => { setLocation(loc); next(); }} className="px-3 py-2 bg-blue-600 text-white rounded">Select</button>
                </div>
              ))}
            </div>
            <button onClick={prev} className="mt-4 px-3 py-2 border rounded">Back</button>
          </div>
        )}

        {step === 4 && (
          <div>
            <h2 className="text-lg font-medium mb-2">Choose date</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <div className="font-medium mb-2">Calendar</div>
                <div className="overflow-y-auto max-h-80 pr-2">
                  {Object.keys(calendar).map((d) => (
                    <button key={d} onClick={() => { setSelectedDate(d); setSelectedTime(null); }} className={`w-full text-left p-2 border rounded ${selectedDate === d ? "bg-blue-50 border-blue-500" : "border-gray-200"}`}>
                      {formatDate(d)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="col-span-2">
                <div className="font-medium mb-2">Available Times {selectedDate && `— ${formatDate(selectedDate)}`}</div>
                <div className="grid grid-cols-2 gap-2 max-h-80 overflow-y-auto pr-2">
                  {selectedDate ? (
                    calendar[selectedDate].map((slot, i) => (
                      <button key={i} disabled={!slot.available} onClick={() => setSelectedTime(slot.time)} className={`p-2 border rounded text-left ${!slot.available ? "opacity-40 cursor-not-allowed" : selectedTime === slot.time ? "bg-blue-600 text-white" : "border-gray-200"}`}>
                        {slot.time}
                      </button>
                    ))
                  ) : (
                    <div className="text-gray-500">Select a date to see time slots.</div>
                  )}
                </div>
              </div>
            </div>

            <div className="flex gap-2 mt-4">
              <button onClick={prev} className="px-3 py-2 border rounded">Back</button>
              <button onClick={() => selectedDate ? next() : alert("Select a date.")} className="ml-auto px-4 py-2 bg-blue-600 text-white rounded">Continue</button>
            </div>
          </div>
        )}

        {step === 5 && (
          <div>
            <h2 className="text-lg font-medium mb-2">Patient Info</h2>
            <div className="space-y-2">
              <input type="text" placeholder="Full Name" value={patientName} onChange={(e) => setPatientName(e.target.value)} className="w-full p-2 border rounded" />
              <input type="text" placeholder="Birth Number" value={birthNumber} onChange={(e) => setBirthNumber(e.target.value)} className="w-full p-2 border rounded" />
            </div>
            <div className="flex gap-2 mt-4">
              <button onClick={prev} className="px-3 py-2 border rounded">Back</button>
              <button onClick={() => patientName && birthNumber ? next() : alert("Please fill in your information.")} className="ml-auto px-4 py-2 bg-blue-600 text-white rounded">Continue</button>
            </div>
          </div>
        )}

        {step === 6 && (
          <div>
            <h2 className="text-lg font-medium mb-2">Summary</h2>
            <div className="p-4 bg-gray-50 border rounded space-y-2">
              <div><strong>User type:</strong> {USER_TYPES.find(u => u.id === userType)?.label}</div>
              <div><strong>Service:</strong> {SERVICES.find(s => s.id === service).label}</div>
              <div><strong>Location:</strong> {location.name}</div>
              <div><strong>Date:</strong> {formatDate(selectedDate)}</div>
              <div><strong>Time:</strong> {selectedTime}</div>
              <div><strong>Doctor:</strong> {assignedDoctor?.name} — {assignedDoctor?.spec}</div>
              <div><strong>Patient Name:</strong> {patientName}</div>
              <div><strong>Birth Number:</strong> {birthNumber}</div>
            </div>

            <button onClick={() => window.location.reload()} className="mt-4 px-4 py-2 bg-blue-600 text-white rounded">New Booking</button>
          </div>
        )}

      </div>
    </div>
  );
}
