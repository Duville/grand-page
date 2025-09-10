import React from 'react';
import './LifestyleSection.css';

const LifestyleSection = () => {
  return (
    <section className="lifestyle-section">
      <div className="container">
        <h2>A lifestyle designed around you.</h2>
        <div className="gallery">
          <div className="gallery-item">
            <img src="/primary-pool.jpg" alt="Primary Pool" />
            <p>Primary Pool</p>
          </div>
          <div className="gallery-item">
            <img src="/kids-play-area.jpg" alt="Kids Play Area" />
            <p>Children's play area</p>
          </div>
          <div className="gallery-item">
            <img src="/accupressure-walkway.jpg" alt="Accupressure Walkway" />
            <p>Accupressure walkway</p>
          </div>
          <div className="gallery-item">
            <img src="/clubhouse.jpg" alt="Clubhouse" />
            <p>Clubhouse</p>
          </div>
          <div className="gallery-item download-brochure">
            <div className="download-content">
              <h3>Download Brochure</h3>
              <p>Get detailed information about Riverdale Grand</p>
              <button className="download-btn">Download Now</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LifestyleSection;
