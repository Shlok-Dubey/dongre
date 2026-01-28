import React, { useState } from "react";

const EmailSignup = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! We'll notify you when we launch.");
    setEmail("");
  };

  return (
    <section className="signup-section">
      <form className="signup-form" onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          required
          onChange={(e) => setEmail(e.target.value)}
        />
        <button type="submit">Notify Me</button>
      </form>
    </section>
  );
};

export default EmailSignup;
