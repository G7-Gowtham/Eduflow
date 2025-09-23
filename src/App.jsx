import React, { useState, useEffect } from "react";
import { Routes, Route, Navigate, NavLink } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import Analytics from "./components/Analytics";
import CourseBuilder from "./components/CourseBuilder";
import Login from "./auth/Login";
import Signup from "./auth/Signup";
import ForgotPassword from "./auth/ForgotPassword";
import { SAMPLE_COURSES } from "./data/sampleCourses";

export default function App() {
  const [courses, setCourses] = useState(SAMPLE_COURSES);
  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem("eduflowUser") || "null")
  );
  const [menuOpen, setMenuOpen] = useState(false);

  function handleLogout() {
    setUser(null);
    localStorage.removeItem("eduflowUser");
  }

  // If not logged in -> show auth routes only
  if (!user) {
    return (
      <Routes>
        <Route path="/" element={<Login setUser={setUser} />} />
        <Route path="/signup" element={<Signup setUser={setUser} />} />
        <Route path="/forgot" element={<ForgotPassword />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    );
  }

  return (
    <div className="app-root">
      <aside className={`app-sidebar ${menuOpen ? "open" : ""}`}>
        <div className="brand">EduFlow</div>
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>
        <nav>
          <NavLink onClick={() => setMenuOpen(false)} to="/" end>
            Dashboard
          </NavLink>
          <NavLink onClick={() => setMenuOpen(false)} to="/builder">
            Course Builder
          </NavLink>
          <NavLink onClick={() => setMenuOpen(false)} to="/analytics">
            Analytics
          </NavLink>
          <button onClick={handleLogout} className="logout">
            Logout
          </button>
        </nav>
      </aside>

      <main className="app-main">
        <Routes>
          <Route
            path="/"
            element={<Dashboard courses={courses} setCourses={setCourses} />}
          />
          <Route
            path="/builder/*"
            element={<CourseBuilder courses={courses} setCourses={setCourses} />}
          />
          <Route
            path="/analytics"
            element={<Analytics courses={courses} />}
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </div>
  );
}
