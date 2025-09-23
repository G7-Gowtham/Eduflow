import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [newPass, setNewPass] = useState("");
  const [msg, setMsg] = useState("");
  const nav = useNavigate();

  function handleReset(e) {
    e.preventDefault();
    const saved = JSON.parse(localStorage.getItem("eduflowAuth") || "null");
    if (!saved || saved.email !== email) {
      return setMsg("Email not found.");
    }
    if (newPass.length < 8) {
      return setMsg("Password must be at least 8 characters.");
    }
    const updated = { ...saved, password: newPass };
    localStorage.setItem("eduflowAuth", JSON.stringify(updated));
    setMsg("Password updated. Redirecting...");
    setTimeout(() => nav("/"), 1500);
  }

  return (
    <div className="auth-container">
      <h2>Reset Password</h2>
      <form onSubmit={handleReset}>
        <input
          type="email"
          placeholder="Registered Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="New Password (min 8 chars)"
          value={newPass}
          onChange={(e) => setNewPass(e.target.value)}
        />
        {msg && <div style={{ marginTop: 6 }}>{msg}</div>}
        <button type="submit">Update</button>
      </form>
      <p style={{ marginTop: 12 }}>
        Back to <Link to="/">Log In</Link>
      </p>
    </div>
  );
}
