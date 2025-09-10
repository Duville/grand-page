import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="newsletter-signup">
        <div className="container">
          <h2>Stay informed with Riverdale Grand.</h2>
          <div className="newsletter-links">
            <a href="#newsletter-july">Newsletter July 2025</a>
            <a href="#newsletter-june">Newsletter June 2025</a>
            <a href="#newsletter-may">Newsletter May 2025</a>
          </div>
          <div className="qr-code">
            <img src="/qr-code.png" alt="QR Code" />
          </div>
        </div>
      </div>
      <div className="sitemap">
        <div className="container">
          <div className="sitemap-column">
            <h3>About Us</h3>
            <ul>
              <li><a href="#board-of-directors">Board of Directors</a></li>
              <li><a href="#family-legacy">Family Legacy</a></li>
              <li><a href="#duville-estate">Duville Estate</a></li>
              <li><a href="#about-us-link">About Us</a></li>
            </ul>
          </div>
          <div className="sitemap-column">
            <h3>Construction</h3>
            <ul>
              <li><a href="#duville-engineering">Duville Engineering</a></li>
              <li><a href="#design-thinking">Design Thinking</a></li>
              <li><a href="#hqe">HQE</a></li>
            </ul>
          </div>
          <div className="sitemap-column">
            <h3>Community</h3>
            <ul>
              <li><a href="#environment-sensitivity">Environment Sensitivity</a></li>
              <li><a href="#sustainability">Sustainability</a></li>
              <li><a href="#safety">Safety</a></li>
            </ul>
          </div>
          <div className="sitemap-column">
            <h3>Projects</h3>
            <ul>
              <li><a href="#ongoing-residential">Ongoing Residential</a></li>
              <li><a href="#ongoing-commercial">Ongoing Commercial</a></li>
              <li><a href="#completed-residential">Completed Residential</a></li>
            </ul>
          </div>
          <div className="sitemap-column">
            <h3>Privacy</h3>
            <ul>
              <li><a href="#privacy-policy">Privacy Policy</a></li>
              <li><a href="#terms-and-conditions">Terms and Conditions</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-logo">
          <img src="/duville-logo-footer.png" alt="Duville Estates" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
