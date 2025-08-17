import React, { useState, useEffect, useRef } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import LoadingBar from "react-top-loading-bar";
import AOS from "aos";
import "aos/dist/aos.css";

import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import DriverLogin from "./components/Driver/DriverLogin";
import DriverSignup from "./components/Driver/DriverSignup";
import AdminLogin from "./components/Admin/AdminLogin";
import AdminSignup from "./components/Admin/AdminSignup";
import About from "./components/About";
import Contact from "./components/Contact";
import TrackBus from "./components/TrackBus";

import "./index.css";
import "./components/Driver/Driver.css";

// Loading animation wrapper
function LoadingWrapper({ children, setProgress }) {
  const location = useLocation();

  useEffect(() => {
    setProgress(30);
    const timer = setTimeout(() => {
      setProgress(100);
    }, 400);
    return () => clearTimeout(timer);
  }, [location, setProgress]);

  return children;
}

function AppContent() {
  const [mode, setMode] = useState("dark");
  const [progress, setProgress] = useState(0);
  const aboutRef = useRef(null);
  const contactRef = useRef(null);

  const location = useLocation();
  const hideRoutes = [
    "/driver/login",
    "/driver/signup",
    "/admin/login",
    "/admin/signup",
  ];
  const shouldHideUI = hideRoutes.includes(location.pathname);

  // Init AOS
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  // Toggle theme
  const toggleMode = () => {
    setMode((prev) => (prev === "dark" ? "light" : "dark"));
  };

  // Apply theme
  useEffect(() => {
    document.body.style.transition =
      "background-color 0.4s ease, color 0.4s ease";
    if (mode === "dark") {
      document.body.classList.add("dark");
      document.body.classList.remove("light");
      document.body.style.backgroundColor = "#121212";
      document.body.style.color = "#ffffff";
    } else {
      document.body.classList.add("light");
      document.body.classList.remove("dark");
      document.body.style.backgroundColor = "#EEBA50";
      document.body.style.color = "#000000";
    }
  }, [mode]);

  // Cursor glow
  useEffect(() => {
    const glow = document.createElement("div");
    glow.className = "custom-cursor";
    document.body.appendChild(glow);

    const moveCursor = (e) => {
      glow.style.left = `${e.clientX}px`;
      glow.style.top = `${e.clientY}px`;
    };

    window.addEventListener("mousemove", moveCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.body.removeChild(glow);
    };
  }, []);

  return (
    <>
      <LoadingBar
        color={mode === "dark" ? "#00e0ff" : "#007bff"}
        progress={progress}
        onLoaderFinished={() => setProgress(0)}
        height={3.5}
        shadow={true}
        waitingTime={200}
      />

      {!shouldHideUI && (
        <Navbar
          title="TrackBus"
          mode={mode}
          toggleMode={toggleMode}
          onAboutClick={() =>
            aboutRef.current?.scrollIntoView({ behavior: "smooth" })
          }
          onContactClick={() =>
            contactRef.current?.scrollIntoView({ behavior: "smooth" })
          }
        />
      )}

      <LoadingWrapper setProgress={setProgress}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/driver/login" element={<DriverLogin />} />
          <Route path="/driver/signup" element={<DriverSignup />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/signup" element={<AdminSignup />} />
          <Route path="/trackbus" element={<TrackBus />} />
        </Routes>
      </LoadingWrapper>

      {!shouldHideUI && location.pathname !== "/trackbus" && (
        <>
          <div data-aos="fade-up">
            <About ref={aboutRef} />
          </div>
          <div data-aos="fade-up">
            <Contact ref={contactRef} />
          </div>
        </>
      )}
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
