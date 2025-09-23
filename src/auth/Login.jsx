import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Login({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const saved = JSON.parse(localStorage.getItem("eduflowAuth") || "null");
    if (!saved || saved.email !== email || saved.password !== password) {
      return setError("Invalid credentials or user not registered.");
    }
    localStorage.setItem("eduflowUser", JSON.stringify(saved));
    setUser(saved);
  }

  return (
    <div className="auth-container">
      <h2>Log In</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error && <div className="error">{error}</div>}
        <button type="submit">Log In</button>
      </form>
      <p style={{ marginTop: 12 }}>
        <Link to="/signup">Create account</Link> |{" "}
        <Link to="/forgot">Forgot password?</Link>
      </p>
    </div>
  );
}
