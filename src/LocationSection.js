import React from 'react';
import './LocationSection.css';

const LocationSection = () => {
  return (
    <section className="location-section">
      <div className="container">
        <div className="location-header">
          <h2>Located at the heart of Kharadi</h2>
          <div className="location-content">
            <div className="location-text">
              <p>
                Within minutes, you'll find leading schools, healthcare, business hubs, and lifestyle destinations - all while enjoying the serenity of a riverside address.
              </p>
              <a href="#map" className="view-map-link">View on Map</a>
            </div>
            <div className="map-container">
              <img src="/kharadi-map.jpg" alt="Kharadi Location Map" />
              <div className="schools-overlay">
                <h3>Schools</h3>
                <div className="school-logos">
                  <img src="/orchids-logo.png" alt="Orchids International School" />
                  <img src="/podar-logo.png" alt="Podar International School" />
                  <img src="/dpes-logo.png" alt="DPES" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="master-plan">
          <h3>Master plan of the Riverdale micro township</h3>
          <img src="/master-plan.jpg" alt="Riverdale Master Plan" />
        </div>
      </div>
    </section>
  );
};

export default LocationSection;