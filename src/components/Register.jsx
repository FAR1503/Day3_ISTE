import "./Register.css";

const Register = () => {
  return (
    <div className="register-page">
      <div className="register-card">
        <h2>Register for <span>HASH</span></h2>
        <p className="register-subtitle">
          Secure your spot and be part of the innovation
        </p>

        <form className="register-form">
          <input type="text" placeholder="Full Name" required />
          <input type="email" placeholder="Email Address" required />
          <input type="text" placeholder="College / Organization" required />

          <select required>
            <option value="">Select Participation Type</option>
            <option>Hackathon</option>
            <option>Workshop</option>
            <option>Tech Talk</option>
          </select>

          <button type="submit">Register Now</button>
        </form>

        <p className="register-note">
          Limited slots available. Early registrations are encouraged.
        </p>
      </div>
    </div>
  );
};

export default Register;
