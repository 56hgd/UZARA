import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import React, { useState } from 'react';
import Home from './Home';
import About from './About';
import Project from './Project';
import Contact from './Contact';
import Uzara from './Uzara';
import './App.css';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <BrowserRouter>
      <div className="app">
        <header className="app-header">
          <div className="brand">MyBrand</div>

          <button
            className={`hamburger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <nav className={`app-nav ${menuOpen ? 'open' : ''}`}>
            <Link to="/" onClick={closeMenu}>🏠 Home</Link>
            <Link to="/about" onClick={closeMenu}>ℹ️ About</Link>
            <Link to="/project" onClick={closeMenu}>📁 Project</Link>
            <Link to="/contact" onClick={closeMenu}>✉️ Contact</Link>
          </nav>
        </header>

        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/project" element={<Project />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        <Uzara />

        <footer className="app-footer">
          <p>&copy; {new Date().getFullYear()} MyBrand. All rights reserved.</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;