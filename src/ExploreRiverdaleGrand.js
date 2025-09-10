import React from 'react';
import './ExploreRiverdaleGrand.css';

const ExploreRiverdaleGrand = () => {
  return (
    <section className="explore-riverdale-grand">
      <div className="container">
        <h2>Explore Riverdale Grand.</h2>
        <div className="explore-content">
          <div className="interior-image">
            <img src="/interior-1.jpg" alt="Riverdale Grand Interior" />
            <div className="features-overlay">
              <div className="features-header">
                <div className="features-icon">⚙</div>
                <h3>Features</h3>
              </div>
              <ul>
                <li>High-pressure Decorative Laminates (HPL) & Plywood (BWP Grade)</li>
                <li>Increased Dimensional Stability</li>
                <li>Laminated upon Best Specially Selected</li>
                <li>Laminated upon Best Specially Selected Hardwood, Real Processed Marine/Outdoor Wood</li>
                <li>Bending/Delamination Proof</li>
                <li>Scratch & Stain Resistant</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="view-gallery-link">
          <a href="#gallery">View Gallery</a>
        </div>
      </div>
    </section>
  );
};

export default ExploreRiverdaleGrand;
