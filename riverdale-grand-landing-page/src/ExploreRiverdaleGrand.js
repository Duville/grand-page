
import React from 'react';

const ExploreRiverdaleGrand = () => {
  return (
    <section className="explore-riverdale-grand">
      <div className="container">
        <h2>Explore Riverdale Grand.</h2>
        <div className="content">
          <div className="image-gallery">
            <img src="interior-1.jpg" alt="Interior View" />
            {/* Add more interior images here */}
          </div>
          <div className="features">
            <h3>Features</h3>
            <ul>
              <li>High-pressure Decorative Laminate (Anti-finger & Anti-scratch)</li>
              <li>Increased dimensional stability</li>
              <li>Calibrated layers for specially selected</li>
              <li>Synthetic layers that integrate with melamine, deco + phenolic resin on wood fiber</li>
              <li>Burbing and lamination on wood</li>
              <li>3-year warranty against termites</li>
            </ul>
            <button className="view-gallery-button">View Gallery</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExploreRiverdaleGrand;
