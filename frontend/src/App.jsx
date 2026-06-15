import { useState, useEffect, useMemo } from "react";
import Home from "./pages/Home";
import "./App.css";

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("legends-theme") || "dark";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("legends-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  // Generate randomized positions for floating background particles
  const particles = useMemo(() => {
    return Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      size: Math.random() * 6 + 2, // 2px to 8px
      left: Math.random() * 100, // percentage
      top: Math.random() * 100, // percentage
      delay: Math.random() * 10, // seconds
      duration: Math.random() * 15 + 15, // 15s to 30s
    }));
  }, []);

  return (
    <div className="app">
      {/* Premium Visual Effects Background */}
      <div className="ambient-bg">
        <div className="glow-orb orb-1"></div>
        <div className="glow-orb orb-2"></div>
        <div className="glow-orb orb-3"></div>
        
        {/* Floating particles background */}
        <div className="particles-container">
          {particles.map((p) => (
            <div
              key={p.id}
              className="particle"
              style={{
                width: `${p.size}px`,
                height: `${p.size}px`,
                left: `${p.left}%`,
                top: `${p.top}%`,
                animation: `floatUp ${p.duration}s linear infinite`,
                animationDelay: `${p.delay}s`,
                opacity: 0.3
              }}
            />
          ))}
        </div>
      </div>

      {/* CSS Float Animation */}
      <style>{`
        @keyframes floatUp {
          0% {
            transform: translateY(100vh) scale(0.5);
            opacity: 0;
          }
          10% {
            opacity: 0.4;
          }
          90% {
            opacity: 0.4;
          }
          100% {
            transform: translateY(-10vh) scale(1.2);
            opacity: 0;
          }
        }
      `}</style>

      <Home theme={theme} toggleTheme={toggleTheme} />
    </div>
  );
}

export default App;