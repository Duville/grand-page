import React from 'react';
import './FloorPlans.css';

const FloorPlans = () => {
  return (
    <section className="floor-plans">
      <div className="container">
        <h2>Homes that breathe with light and space.</h2>
        <p className="subtitle">Starting at 1.55 Cr</p>
        <div className="plans-grid">
          <div className="plan-item">
            <img src="/plan-1417-carpet.jpg" alt="1417 Carpet Plan" />
            <div className="plan-info">
              <h3>1417 Carpet</h3>
              <p>3BHK Riverfacing | 2.45 CR</p>
              <a href="#explore-1" className="explore-link">Explore</a>
            </div>
          </div>
          <div className="plan-item">
            <img src="/plan-1191-carpet.jpg" alt="1191 Carpet Plan" />
            <div className="plan-info">
              <h3>1191 Carpet</h3>
              <p>3BHK Cityfacing | 1.98 CR</p>
              <a href="#explore-2" className="explore-link">Explore</a>
            </div>
          </div>
          <div className="plan-item">
            <img src="/plan-1139-carpet.jpg" alt="1139 Carpet Plan" />
            <div className="plan-info">
              <h3>1139 Carpet</h3>
              <p>3BHK Cityfacing | 1.95 CR</p>
              <a href="#explore-3" className="explore-link">Explore</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FloorPlans;
