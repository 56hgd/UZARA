import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <section className="home-page">
      <div className="hero">
        <h1>Welcome to My Portfolio</h1>
        <p className="hero-subtitle">
          I build clean, functional, and user-friendly web experiences.
        </p>
        <div className="hero-actions">
          <Link to="/project" className="btn btn-primary">
            View My Work
          </Link>
          <Link to="/about" className="btn btn-secondary">
            Learn More
          </Link>
        </div>
      </div>

      <div className="home-highlights">
        <div className="highlight-card">
          <h2>What I Do</h2>
          <p>Full-stack development with a focus on clean, maintainable code.</p>
        </div>
        <div className="highlight-card">
          <h2>How I Work</h2>
          <p>Thoughtful design, solid engineering, and attention to detail.</p>
        </div>
        <div className="highlight-card">
          <h2>Get In Touch</h2>
          <p>
            Have a project in mind? <Link to="/contact">Contact me</Link>.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Home;