import React from 'react';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="video-section">
            <iframe
              src="https://www.youtube.com/embed/4UZrsTqkcW4?autoplay=1&mute=1&loop=1&playlist=4UZrsTqkcW4&controls=0&showinfo=0&rel=0"
              frameBorder="0"
              allow="autoplay; encrypted-media"
              allowFullScreen
              title="React Coding Tutorial"
            ></iframe>
      </div>
      <div className="hero-text-section">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1>The beginning of your beautiful life.</h1>
              <div className="hero-description">
                <p>
                  Duville Estates unveils Riverdale Grand, the final piece of its 31-acre township. An
                  exclusive gated community with premiere 3BHk homes from ₹1.55 Cr and 4BHk from
                  ₹3.0 Cr.
                </p>
                <p>
                  Situated at the heart of Kharadi, Riverdale Grand features a Medusa Avenue — a vibrant
                  high-street retail promenade along the riverfront.
                </p>
                <p>
                  Scheduled for handover by September 2026, Riverdale Grand is designed to deliver
                  excellence across every touchpoint, and crafted for every member of the family.
                </p>
                <p>Your search for a luxurious riverside address ends here - and a beautiful life begins.</p>
              </div>
            </div>
            <div className="hero-image">
              <img src="/hero-image.jpg" alt="Riverdale Grand" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
