import { useState } from "react";
import Sidebar from "./component/sidebar";
import Navbar from "./component/navbar";
import Dashboard from "./component/dashboard";
import Register from "./component/register";
import Appointment from "./component/appointment";
import BookAppointment from "./component/book appointment";
import "./App.css";


function App() {
  const [page, setPage] = useState("Dashboard");

  let displayPage;
  if (page === "Dashboard") {
    displayPage = <Dashboard />;
  } else if (page === "Register") {
    displayPage = <Register />;
  }else if (page === "Appointment") {
  displayPage = <Appointment />;
}else if (page === "BookAppointment") {
  displayPage = < BookAppointment />;
}

  return (
    <div className="app">
      <Sidebar setPage={setPage} />
      <div className="main-content">
        <Navbar />
        {displayPage}
      </div>
    </div>
  );
}

export default App;