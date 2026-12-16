
import { useState, useEffect } from "react";

function Dashboard() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    let savedAppointments =
      JSON.parse(localStorage.getItem("appointments")) || [];
    setAppointments(savedAppointments);
  });

  let total = appointments.length;
  let pending = appointments.filter((appointment) => appointment.status === "Pending").length;
  let confirmed = appointments.filter((appointment) => appointment.status === "Confirmed").length;
  let completed = appointments.filter((appointment) => appointment.status === "Completed").length;

  return (
    <div className="dashboard">
      <h2>Welcome Back, Receptionist!</h2>
      <p>Here is your hospital overview.</p>
      <div className="stats-container">
        <div className="stat-card">
          <h3>Total Appointments</h3>
          <h1>{total}</h1>
        </div>
        <div className="stat-card">
          <h3>Pending</h3>
          <h1>{pending}</h1>
        </div>
        <div className="stat-card">
          <h3>Confirmed</h3>
          <h1>{confirmed}</h1>
        </div>
        <div className="stat-card">
          <h3>Completed</h3>
          <h1>{completed}</h1>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
