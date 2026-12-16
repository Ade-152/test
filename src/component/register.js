
import { useState } from "react";

function Register() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    let patients = JSON.parse(localStorage.getItem("patients")) || [];
    let newPatient = {
      name: name,
      phone: phone,
      email: email
    };
    patients.push(newPatient);
    localStorage.setItem("patients", JSON.stringify(patients));
    setName("");
    setPhone("");
    setEmail("");
  }

  return (
    <div className="form-container">
      <h2>Register Patient</h2>
      <p>Enter patient information below.</p>
      <form onSubmit={handleSubmit}>
        <label>Full Name</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
        <label>Phone Number</label>
        <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} required/>
        <label>Email Address</label>
        <input type="email"value={email} onChange={(e) => setEmail(e.target.value)} required/>
        <button type="submit">Register Patient</button>
      </form>
    </div>
  );
}

export default Register;
