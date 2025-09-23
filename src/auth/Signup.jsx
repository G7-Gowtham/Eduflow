import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Signup({ setUser }) {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");
  const nav = useNavigate();

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const { username, email, password } = form;
    if (!username.trim() || !email.includes("@")) {
      return setError("Valid username and email required.");
    }
    if (password.length < 8) {
      return setError("Password must be at least 8 characters.");
    }
    const userData = { username, email, password };
    localStorage.setItem("eduflowAuth", JSON.stringify(userData));
    setUser(userData);
    nav("/");
  }

  return (
    <div className="auth-container">
      <h2>Sign Up</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="username"
          placeholder="Username"
          value={form.username}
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
          placeholder="Password (min 8 chars)"
          value={form.password}
          onChange={handleChange}
        />
        {error && <div className="error">{error}</div>}
        <button type="submit">Sign Up</button>
      </form>
      <p style={{ marginTop: 12 }}>
        Already have an account? <Link to="/">Log In</Link>
      </p>
    </div>
  );
}
