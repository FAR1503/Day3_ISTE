import React, { useEffect, useState } from "react";
import "./Countdown.css";

const Countdown = () => {
  const eventDate = new Date(2026, 1, 15, 9, 0).getTime();
  const [timeLeft, setTimeLeft] = useState({});

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const diff = eventDate - now;

      if (diff <= 0) {
        clearInterval(timer);
        setTimeLeft(null);
        return;
      }

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="countdown-hero">
      <h2 className="countdown-heading">
        🚀 HASH Begins In
      </h2>

      {timeLeft ? (
        <div className="countdown-glow-wrapper">
          {Object.entries(timeLeft).map(([label, value]) => (
            <div
              key={label}
              className={`time-glass ${label === "seconds" ? "pulse" : ""}`}
            >
              <span className="time-value">{value}</span>
              <span className="time-label">{label}</span>
            </div>
          ))}
        </div>
      ) : (
        <p className="event-live">🎉 The Event Is Live!</p>
      )}
    </section>
  );
};

export default Countdown;
