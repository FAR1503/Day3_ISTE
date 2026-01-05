import React from "react";
import "./Events.css";

const Events = () => {
  return (
    <section className="events-section" id="events">
      <div className="events-container">

        <h2 className="events-title">Events at HASH</h2>
        <p className="events-subtitle">
          Experience innovation through competitions, workshops, and challenges
        </p>

        <div className="events-grid">

          <div className="event-card">
            <h3>💻 Hackathon</h3>
            <p>
              A high-energy coding challenge where teams build innovative
              solutions within a limited time frame.
            </p>
            <span className="event-tag">Core Event</span>
          </div>

          <div className="event-card">
            <h3>🎯 Tech Quiz</h3>
            <p>
              Test your technical knowledge and problem-solving skills
              across multiple domains.
            </p>
            <span className="event-tag">Competition</span>
          </div>

          <div className="event-card">
            <h3>🛠️ Workshops</h3>
            <p>
              Hands-on sessions on trending technologies led by
              industry experts.
            </p>
            <span className="event-tag">Learning</span>
          </div>

          <div className="event-card">
            <h3>🤖 Project Expo</h3>
            <p>
              Showcase your innovative projects and get evaluated
              by professionals.
            </p>
            <span className="event-tag">Exhibition</span>
          </div>

          <div className="event-card">
            <h3>⚡ Debugging Challenge</h3>
            <p>
              Identify and fix errors under pressure to prove
              your coding skills.
            </p>
            <span className="event-tag">Skill Test</span>
          </div>

          <div className="event-card">
            <h3>🎤 Expert Talks</h3>
            <p>
              Gain insights from industry leaders on emerging
              technologies and career growth.
            </p>
            <span className="event-tag">Talk</span>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Events;
