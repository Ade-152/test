
import { useState, useEffect } from "react";

function Appointment() {
  const [appointments, setAppointments] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    let savedAppointments =
      JSON.parse(localStorage.getItem("appointments")) || [];

    setAppointments(savedAppointments);
  }, []);
  function deleteAppointment(index) {
    let updatedAppointments = appointments.filter(
      (appointment, i) => i !== index
    );
    setAppointments(updatedAppointments);
    localStorage.setItem(
      "appointments",
      JSON.stringify(updatedAppointments)
    );
  }
  function updateStatus(index, status) {
    let updatedAppointments = [...appointments];
    updatedAppointments[index].status = status;
    setAppointments(updatedAppointments);
    localStorage.setItem(
      "appointments",
      JSON.stringify(updatedAppointments)
    );
  }
let filteredAppointments = appointments.filter((appointment) =>
  appointment.name.toLowerCase().includes(search.toLowerCase())
);

if (statusFilter !== "All") {
  filteredAppointments = filteredAppointments.filter(
    (appointment) => appointment.status === statusFilter
  );
}
  return (
    <div className="appointment-container">
      <h2>Appointment List</h2>
      <p>Manage all patient appointments.</p>

      <div className="search-filter">
     <input type="text" placeholder="Search patient name..." value={search} onChange={(e) => setSearch(e.target.value)}/>
     <select value={statusFilter}  onChange={(e) => setStatusFilter(e.target.value)}>
    <option value="All">All Status</option>
   <option value="Pending">Pending</option>
    <option value="Confirmed">Confirmed</option>
    <option value="Completed">Completed</option>
   </select>
</div>
      <table>
        <thead>
          <tr>
            <th>Patient Name</th>
            <th>Date</th>
            <th>Time</th>
            <th>Reason</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredAppointments.map((appointment, index) => (
            <tr key={index}>
              <td>{appointment.name}</td>
              <td>{appointment.date}</td>
              <td>{appointment.time}</td>
              <td>{appointment.reason}</td>
              {filteredAppointments.length === 0 && (
             <tr>
             <td colSpan="6" className="no-data"> No appointments found. </td>
         </tr>
        )}

              <td>
                <select value={appointment.status} onChange={(e) => updateStatus(index, e.target.value) } >
                  <option>Pending</option>
                  <option>Confirmed</option>
                  <option>Completed</option>
                </select>
              </td>
              <td>
                <button onClick={() => deleteAppointment(index)}> Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Appointment;
