import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar({ title, mode, toggleMode, onAboutClick, onContactClick }) {
  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`navbar navbar-expand-lg sticky-top ${
        mode === "dark"
          ? "navbar-custom-dark shadow-sm"
          : "navbar-custom-light shadow-sm"
      }`}
    >
      <div className="container">
        <Link className="navbar-brand fw-bold text-uppercase" to="/">
          {title}
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto">
            <li className="nav-item">
              <Link className="nav-link active px-3" to="/">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <button
                className="nav-link px-3 btn btn-link"
                onClick={onAboutClick}
              >
                About
              </button>
            </li>
            <li className="nav-item">
              <button
                className="nav-link px-3 btn btn-link"
                onClick={onContactClick}
              >
                Contact
              </button>
            </li>
          </ul>

          {/* Dark/Light Mode Switch */}
          <div className="form-check form-switch ms-3">
            <input
              className="form-check-input"
              type="checkbox"
              id="modeSwitch"
              onChange={toggleMode}
              checked={mode !== "dark"}
            />
            <label
              className={`form-check-label ${
                mode === "dark" ? "text-light" : "text-dark"
              }`}
              htmlFor="modeSwitch"
            >
              {mode === "dark" ? "Dark Mode" : "Light Mode"}
            </label>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}

export default Navbar;
