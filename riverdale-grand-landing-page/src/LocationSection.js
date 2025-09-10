
import React from 'react';

const LocationSection = () => {
  return (
    <section className="location-section">
      <div className="container">
        <h2>Located at the heart of Kharadi</h2>
        <p>
          Within minutes, you'll find leading schools, healthcare,
          business hubs, and lifestyle destinations - all while enjoying
          the serenity of a riverside address.
        </p>
        <a href="#view-on-map" className="view-map-link">View on Map</a>
        <div className="map-and-details">
          <img src="kharadi-map.jpg" alt="Kharadi Map" className="kharadi-map" />
          <div className="master-plan">
            <img src="master-plan.jpg" alt="Master plan of the Riverdale micro township" />
            <h3>Master plan of the Riverdale micro township</h3>
          </div>
          <div className="schools-and-logos">
            <h4>Schools</h4>
            <div className="school-logos">
              <img src="orchids-logo.png" alt="Orchids" />
              <img src="podar-logo.png" alt="Podar" />
              <img src="dpes-logo.png" alt="DPES" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
