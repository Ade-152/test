
function Sidebar({ setPage }) {
  return (
    <div className="sidebar">
      <h2>CurePoint Hospital</h2>
      <ul>
        <li onClick={() => setPage("Dashboard")}>Dashboard</li>
        <li onClick={() => setPage("Register")}> Register Patient</li>
        <li onClick={() => setPage("BookAppointment")}> Book Appointment </li>
        <li onClick={() => setPage("Appointment")}> Appointment List</li>
      </ul>
    </div>
  );
}

export default Sidebar;
