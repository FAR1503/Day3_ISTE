import React from "react";
import "./About.css";

const About = () => {
  return (
    <section className="about-section" id="about">
      <div className="about-container">
        
        <h2 className="about-title">About HASH</h2>

        <p className="about-description">
          HASH is a premier technical event designed to ignite innovation and
          collaboration among aspiring engineers, developers, and creators.
          The event serves as a platform for participants to transform ideas
          into impactful solutions using technology.
        </p>

        <div className="about-cards">

          <div className="about-card">
            <h3>🚀 Our Vision</h3>
            <p>
              To empower students and professionals by fostering creativity,
              teamwork, and problem-solving through real-world challenges.
            </p>
          </div>

          <div className="about-card">
            <h3>💡 What to Expect</h3>
            <p>
              Hands-on hackathons, expert talks, workshops, and competitive
              events that push boundaries and inspire innovation.
            </p>
          </div>

          <div className="about-card">
            <h3>🌐 Who Can Participate</h3>
            <p>
              Open to all tech enthusiasts — beginners, innovators, and
              experienced developers eager to learn and collaborate.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
