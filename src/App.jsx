import React from 'react';
import Hero from './components/Hero';
import Quotes from './components/Quotes';
import ContactForm from './components/ContactForm';
import { Ribbon } from 'lucide-react';
import './App.css';

function App() {
  return (
    <div className="app">
      {/* Navbar */}
      <nav className="navbar">
        <div className="container nav-container">
          <div className="nav-logo">
            <Ribbon />
            <span>CancerAware</span>
          </div>
          <div className="nav-links">
            <a href="#" className="nav-link-active">Home</a>
            <a href="#about" className="nav-link">About</a>
            <a href="#resources" className="nav-link">Resources</a>
            <a href="#contact" className="nav-link">Contact</a>
          </div>
        </div>
      </nav>

      <main>
        <Hero />
        <Quotes />
        <ContactForm />
      </main>

      <footer className="footer">
        <div className="container footer-content">
          <p>© 2024 Cancer Awareness & Support. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
