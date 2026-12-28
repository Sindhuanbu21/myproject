import React, { useState } from "react";

function Register() {
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const form = e.target;

    if (form.password.value !== form.confirmPassword.value) {
      setMessage("Passwords do not match");
      return;
    }

    setMessage("Registration Successful!");
    form.reset();
  }

  return (
    <div>
      <h1>Registration Form</h1>

      <form onSubmit={handleSubmit}>
        <label>Full Name</label><br />
        <input type="text" placeholder="Enter your name" required />
        <br /><br />

        <label>Email Address</label><br />
        <input type="email" placeholder="Enter your email" required />
        <br /><br />

        <label>Phone Number</label><br />
        <input type="tel" placeholder="Enter phone number"
          pattern="[0-9]{10}" required />
        <br /><br />

        <label>Password</label><br />
        <input type="password" name="password"
          placeholder="Enter password" minLength="6" required />
        <br /><br />

        <label>Confirm Password</label><br />
        <input type="password" name="confirmPassword"
          placeholder="Confirm password" required />
        <br /><br />

        <label>Gender</label><br />
        <input type="radio" name="gender" required /> Male
        <input type="radio" name="gender" /> Female
        <input type="radio" name="gender" /> Other
        <br /><br />

        <label>Date of Birth</label><br />
        <input type="date" required />
        <br /><br />

        <label>Course</label><br />
        <select defaultValue="" required>
          <option value="" disabled>Select Course</option>
          <option>B.Sc Computer Science</option>
          <option>BCA</option>
          <option>MCA</option>
          <option>M.Sc Computer Science</option>
        </select>
        <br /><br />

        <label>Address</label><br />
        <textarea placeholder="Enter your address" required />
        <br /><br />

        <input type="checkbox" required />
        Accept Terms and Conditions
        <br /><br />

        <button type="submit">Register</button>

        <p>{message}</p>
      </form>
    </div>
  );
}

export default Register;