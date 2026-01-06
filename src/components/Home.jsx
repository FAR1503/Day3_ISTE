import "./Home.css";
import Countdown from "./Countdown";
import hashLogo from "/myimage2.png";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="home">

      {/* HERO SECTION */}
<section className="home-hero">
  <div className="hero-lights"></div>

  <div className="hero-content">

    {/* LOGO */}
    <img
      src={hashLogo}
      alt="HASH Event Logo"
      className="hash-logo"
    />

    {/* TEXT */}
    <h1>
      HASH <span>2026</span>
    </h1>

    <p className="tagline">
      Where Ideas Turn Into <span>Innovation</span>
    </p>

    {/* BUTTONS */}
<div className="hero-buttons">
  <Link to="/register" className="btn primary">
    Register
  </Link>

  <Link to="/events" className="btn outline">
    View Events
  </Link>
</div>


  </div>
</section>


      {/* WHAT IS HASH */}
      <section className="about-hash">
        <h2>What is <span>HASH</span>?</h2>
        <p>
          HASH is a flagship technical event designed to ignite creativity,
          encourage collaboration, and transform innovative ideas into
          real-world solutions. From intense hackathons to insightful
          workshops, HASH is where technology meets purpose.
        </p>
      </section>

      {/* FEATURE CARDS */}
      <section className="hash-features">
        <div className="feature-card">
          <h3>⚡ Hackathons</h3>
          <p>24+ hours of nonstop coding to solve real-world challenges.</p>
        </div>

        <div className="feature-card">
          <h3>🎓 Workshops</h3>
          <p>Hands-on sessions guided by industry experts and mentors.</p>
        </div>

        <div className="feature-card">
          <h3>🎤 Tech Talks</h3>
          <p>Insights from professionals shaping the future of technology.</p>
        </div>

        <div className="feature-card">
          <h3>🤝 Networking</h3>
          <p>Connect with like-minded innovators and build lasting networks.</p>
        </div>
      </section>

      <section className="why-hash">
  <h2>Why Participate in <span>HASH</span>?</h2>

  <div className="why-grid">
    <div className="why-card">
      <h3>🚀 Skill Growth</h3>
      <p>Enhance your technical, problem-solving, and teamwork skills.</p>
    </div>

    <div className="why-card">
      <h3>💡 Real-World Problems</h3>
      <p>Work on challenges inspired by real industry scenarios.</p>
    </div>

    <div className="why-card">
      <h3>🤝 Expert Mentorship</h3>
      <p>Get guidance from experienced mentors throughout the event.</p>
    </div>

    <div className="why-card">
      <h3>📜 Certifications</h3>
      <p>Earn certificates that add value to your academic profile.</p>
    </div>
  </div>
</section>


      {/* TAGLINE STRIP */}
      <section className="hash-tagline">
        <h2>Code. Create. Collaborate. Conquer.</h2>
      </section>

      {/* PRIZE POOL */}
      <section className="prize-pool">
        <h2>🏆 <span>HACKATHON</span> Prize Pool</h2>
        <p className="prize-subtitle">
          Compete, innovate, and stand a chance to win exciting rewards
        </p>

        <div className="prize-cards">
          <div className="prize-card gold">
            <h3>🥇 First Prize</h3>
            <p className="amount">₹25,000</p>
            <span>+ Certificates & Goodies</span>
          </div>

          <div className="prize-card silver">
            <h3>🥈 Second Prize</h3>
            <p className="amount">₹15,000</p>
            <span>+ Certificates</span>
          </div>

          <div className="prize-card bronze">
            <h3>🥉 Third Prize</h3>
            <p className="amount">₹10,000</p>
            <span>+ Certificates</span>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
