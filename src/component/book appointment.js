
import { useState } from "react";

function BookAppointment() {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [reason, setReason] = useState("");

  let patients = JSON.parse(localStorage.getItem("patients")) || [];

  function handleSubmit(e) {
    e.preventDefault();

    let appointments =
      JSON.parse(localStorage.getItem("appointments")) || [];
    let newAppointment = {
      name: name,
      date: date,
      time: time,
      reason: reason,
      status: "Pending"
    };

    appointments.push(newAppointment);

    localStorage.setItem(
      "appointments",
      JSON.stringify(appointments)
    );

    setName("");
    setDate("");
    setTime("");
    setReason("");
  }

  return (
    <div className="form-container">
      <h2>Book Appointment</h2>
      <p>Select a registered patient and enter appointment details.</p>
      <form onSubmit={handleSubmit}>
        <label>Patient Name</label>
        <select value={name} onChange={(e) => setName(e.target.value)} required >
          <option value="">Select Patient</option>
          {patients.map((patient, index) => (
            <option key={index} value={patient.name}>
              {patient.name}
            </option>
          ))}
        </select>
        <label>Appointment Date</label>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
        <label>Appointment Time</label>
        <input type="time" value={time} onChange={(e) => setTime(e.target.value)} required />
        <label>Reason for Visit</label>
        <input type="text" value={reason} onChange={(e) => setReason(e.target.value)} required/>
        <button type="submit">Book Appointment</button>
      </form>
    </div>
  );
}
export default BookAppointment;
