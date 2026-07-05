import React from 'react';
import "./Footer.css"

const Terminal = ({ size = 24, color = "currentColor", ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>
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

const Mail = ({ size = 24, color = "currentColor", ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
  </svg>
);

const Twitter = ({ size = 24, color = "currentColor", ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
  </svg>
);

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <footer className="footer">
        <div className="footer-container">
          
          {/* Brand & Description */}
          <div className="footer-brand">
            <a href="#home" className="footer-logo-link">
              <div className="footer-logo-icon">
                <Terminal size={15} color="white" />
              </div>
              <span className="footer-logo-text">
                Tasmeer<span className="footer-logo-highlight">Zaidi</span>
              </span>
            </a>
            <p className="footer-description">
              Software Engineering student at Sheffield Hallam University, specializing in full-stack web and application development, with proficiency in Next.js and skills in C# and .NET, focused on user experience integration with system architecture.
            </p>
          </div>

          <div className="footer-links-wrapper">
            {/* Quick Links Column */}
            <div>
              <h3 className="footer-column-title">Quick Links</h3>
              <ul className="footer-link-list">
                <li><a href=".." className="footer-link">Home</a></li>
                <li><a href="./projects" className="footer-link">Projects</a></li>
                <li><a href="#about" className="footer-link">Resume</a></li>
              </ul>
            </div>
          </div>
          
        </div>

        {/* Bottom Copyright & Socials */}
        <div className="footer-bottom">
          <p className="footer-copyright">
            &copy; {currentYear} Software Engineer. All rights reserved. Built with Next.js.
          </p>
          
          <div className="footer-socials">
            <a href="https://github.com/tasmeerhaider" target="_blank" rel="noreferrer" className="footer-social-link" aria-label="GitHub">
              <Github size={20} />
            </a>
            <a href="https://linkedin.com/in/tasmeer-haider-052729399" target="_blank" rel="noreferrer" className="footer-social-link linkedin" aria-label="LinkedIn">
              <Linkedin size={20} />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
