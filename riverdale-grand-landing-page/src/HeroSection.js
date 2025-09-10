
import React from 'react';

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="video-background">
        <iframe
          src="https://www.youtube.com/embed/your_video_id?autoplay=1&mute=1&loop=1&playlist=your_video_id&controls=0"
          frameBorder="0"
          allow="autoplay; encrypted-media"
          allowFullScreen
          title="Riverdale Grand Promotional Video"
        ></iframe>
      </div>
      <div className="hero-content">
        <h1>The beginning of your beautiful life.</h1>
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
    </section>
  );
};

export default HeroSection;
