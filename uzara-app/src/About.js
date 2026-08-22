import React from 'react';

function About() {
  return (
    <section className="about-page">
      <h1 id="about-us">About Us</h1>
      <p className="about-intro">
        We're a small team focused on building clean, reliable, and
        user-friendly web experiences.
      </p>

      <div className="about-grid">
        <div className="about-card">
          <h2>Our Mission</h2>
          <p>
            To design and build software that solves real problems without
            unnecessary complexity — fast, accessible, and easy to maintain.
          </p>
        </div>

        <div className="about-card">
          <h2>Our Story</h2>
          <p>
            What started as a small side project grew into a platform built
            around good design, thoughtful engineering, and a focus on the
            people who use it.
          </p>
        </div>

        <div className="about-card">
          <h2>Our Values</h2>
          <ul className="about-values">
            <li>Quality over speed</li>
            <li>Transparency with users</li>
            <li>Continuous improvement</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default About;