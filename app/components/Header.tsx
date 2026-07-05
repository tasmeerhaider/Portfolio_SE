"use client";

import React, { useState, useEffect } from 'react';
import "./Header.css";

const Menu = ({ size = 24, color = "currentColor", ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>
  </svg>
);

const X = ({ size = 24, color = "currentColor", ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
  </svg>
);

const Github = ({ size = 24, color = "currentColor", ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.5-1.4 6.5-7.14a5.4 5.4 0 0 0-1.5-3.8 5.3 5.3 0 0 0-.15-3.7s-1.2-.38-3.9 1.4a13.38 13.38 0 0 0-7 0C6.2 2.5 5 2.88 5 2.88a5.3 5.3 0 0 0-.15 3.7 5.4 5.4 0 0 0-1.5 3.8c0 5.72 3.35 6.79 6.5 7.14a4.8 4.8 0 0 0-1 3.02V22"/><path d="M9 20c-5 1.5-5-2.5-7-3"/>
  </svg>
);

const Linkedin = ({ size = 24, color = "currentColor", ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>
  </svg>
);

const Terminal = ({ size = 24, color = "currentColor", ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>
  </svg>
);

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Handle scroll effect for glassmorphism background
  useEffect(() => {
    // 2. We use 'any' so TypeScript allows us to check e.target without crashing
    const handleScroll = (e?: any) => {
      const scrollPosition = 
        window.scrollY || 
        document.documentElement.scrollTop || 
        document.body.scrollTop || 
        (e?.target?.scrollTop) || 
        0;

      setIsScrolled(scrollPosition > 20);
    };

    window.addEventListener('scroll', handleScroll, true);
    
    // Run once on load just to be safe
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll, true);
  }, []);

  const navLinks = [
    { name: 'Projects', href: './projects' },
  ];

  return (
    <header className={`header ${isScrolled ? 'scrolled' : 'transparent'}`}>
      <div className="nav-container">
        
        {/* Logo Section */}
        <a href=".." className="logo-link">
          <div className="logo-icon-wrapper">
            <Terminal size={15} color="white" />
          </div>
          <span className="logo-text">
            Tasmeer<span className="logo-text-highlight">Zaidi</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          <ul className="nav-links">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href} className="nav-link">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          <div className="social-links">
            <a href="https://github.com/tasmeerhaider" target="_blank" rel="noreferrer" className="social-link" aria-label="GitHub">
              <Github size={20} />
            </a>
            <a href="https://linkedin.com/in/tasmeer-haider-052729399" target="_blank" rel="noreferrer" className="social-link linkedin" aria-label="LinkedIn">
              <Linkedin size={20} />
            </a>
            <a href="/resume.pdf" className="resume-btn">
              Resume
            </a>
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="mobile-menu-btn"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
        <ul className="mobile-nav-links">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="mobile-nav-link"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
        <hr className="mobile-divider" />
        <div className="mobile-social-container">
          <div className="mobile-social-links">
            <a href="https://github.com" className="social-link" aria-label="GitHub">
              <Github size={24} />
            </a>
            <a href="https://linkedin.com" className="social-link linkedin" aria-label="LinkedIn">
              <Linkedin size={24} />
            </a>
          </div>
          <a href="/resume.pdf" className="mobile-resume-btn">
            Resume
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;