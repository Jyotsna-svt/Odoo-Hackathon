import { useState } from "react";
import api from "../services/api";

function Signup() {
  const [form, setForm] = useState({
    name: "",
    employeeId: "",
    email: "",
    password: "",
    role: "employee",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await api.post("/auth/signup", form);

      setMessage("Signup successful!");

      console.log(response.data);
    } catch (error) {
      setMessage(
        error.response?.data?.error || "Signup failed"
      );
    }
  };

  return (
    <div>
      <h1>Employee Management System</h1>

      <h2>Sign Up</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          name="employeeId"
          placeholder="Employee ID"
          value={form.employeeId}
          onChange={handleChange}
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
        />

        <select
          name="role"
          value={form.role}
          onChange={handleChange}
        >
          <option value="employee">Employee</option>
          <option value="admin">Admin</option>
        </select>

        <button type="submit">
          Sign Up
        </button>
      </form>

      <p>{message}</p>
    </div>
  );
}

export default Signup;