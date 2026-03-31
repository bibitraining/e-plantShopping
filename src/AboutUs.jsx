import React from 'react';

const AboutUs = () => {
  return (
    <div className="about-us-container" style={{
      padding: '2rem',
      maxWidth: '800px',
      margin: '0 auto',
      color: '#2d5a27',
      fontFamily: 'Georgia, serif',
    }}>
      <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: '#1a3a17' }}>
        About Paradise Nursery
      </h2>
      <p style={{ lineHeight: '1.8', marginBottom: '1rem', fontSize: '1.05rem' }}>
        Welcome to <strong>Paradise Nursery</strong> — your premier destination for beautiful,
        healthy houseplants. Founded with a passion for bringing the tranquility of nature
        indoors, we curate a wide selection of plants to suit every home, lifestyle, and skill
        level.
      </p>
      <p style={{ lineHeight: '1.8', marginBottom: '1rem', fontSize: '1.05rem' }}>
        From air-purifying foliage to vibrant flowering plants, our collection is sourced from
        trusted growers who share our commitment to quality and sustainability. Whether you are a
        seasoned plant enthusiast or just starting your green journey, our team is here to help
        you find the perfect plant companion.
      </p>
      <p style={{ lineHeight: '1.8', fontSize: '1.05rem' }}>
        At Paradise Nursery, we believe every space deserves a touch of green. Let us help you
        create your own little paradise — one plant at a time.
      </p>
    </div>
  );
};

export default AboutUs;
