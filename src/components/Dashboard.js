import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

const typingTexts = [
  "Hey Wanna Know About Bus Timings !",
  "Just Go To Track Bus  :)",
];

function Dashboard() {
  const navigate = useNavigate();

  const [currentText, setCurrentText] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = typingTexts[textIndex];
    let typingSpeed = isDeleting ? 60 : 120;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setCurrentText(currentPhrase.substring(0, charIndex + 1));
        setCharIndex((prev) => prev + 1);

        if (charIndex + 1 === currentPhrase.length) {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        setCurrentText(currentPhrase.substring(0, charIndex - 1));
        setCharIndex((prev) => prev - 1);

        if (charIndex === 0) {
          setIsDeleting(false);
          setTextIndex((prev) => (prev + 1) % typingTexts.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, textIndex]);

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <div className="dashboard-container container mt-4">
      <h1 className="text-center mb-4 dashboard-title">Dashboard</h1>

      {/* Stats */}
      <div className="row justify-content-center mb-5 stat-card-row">
        <div className="col-sm-6 col-md-3">
          <div className="stat-card bg-blue">
            <h2>24</h2>
            <p>Active Buses 🚌</p>
          </div>
        </div>
        <div className="col-sm-6 col-md-3">
          <div className="stat-card bg-green">
            <h2>1,247</h2>
            <p>Students 🎓</p>
          </div>
        </div>
        <div className="col-sm-6 col-md-3">
          <div className="stat-card bg-purple">
            <h2>32</h2>
            <p>Drivers 👤</p>
          </div>
        </div>
        <div className="col-sm-6 col-md-3">
          <div className="stat-card bg-orange">
            <h2>18</h2>
            <p>Routes 🧭</p>
          </div>
        </div>
      </div>

      {/* Navigation Cards */}
      <div className="row g-4 justify-content-center">
        <div className="col-md-4">
          <div className="dashboard-card" onMouseMove={handleMouseMove}>
            <h5 className="card-title">Student</h5>
            <p className="card-text">View schedules, track buses & enjoy.</p>
            <button
              className="btn btn-primary"
              onClick={() => navigate("/trackbus")}
            >
              Track Bus
            </button>
          </div>
        </div>
        <div className="col-md-4">
          <div className="dashboard-card" onMouseMove={handleMouseMove}>
            <h5 className="card-title">Bus Driver</h5>
            <p className="card-text">
              Check assigned routes and update live location.
            </p>
            <button
              className="btn btn-success"
              onClick={() => navigate("/driver/login")}
            >
              Go to Driver
            </button>
          </div>
        </div>
        <div className="col-md-4">
          <div className="dashboard-card" onMouseMove={handleMouseMove}>
            <h5 className="card-title">Admin</h5>
            <p className="card-text">
              Manage schedules, users, and system settings.
            </p>
            <button
              className="btn btn-warning"
              onClick={() => navigate("/admin/login")}
            >
              Go to Admin
            </button>
          </div>
        </div>
      </div>

      {/* Typing Effect */}
      <div className="typing-area text-center mt-5">
        <h3 className={`typing-text ${isDeleting ? "fade-out" : ""}`}>
          {currentText}
        </h3>
      </div>
    </div>
  );
}

export default Dashboard;
