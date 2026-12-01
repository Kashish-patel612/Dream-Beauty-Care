
import React from 'react';

function About() {
  return (
    <section className="container py-5">
      <div className="row align-items-center g-5">
        <div className="col-md-6">
          <img
            className="about-image"
            src="https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=900"
            alt="Beauty spa"
          />
        </div>
        <div className="col-md-6">
          <p className="subtitle">ABOUT OUR SALON</p>
          <h1 className="section-title">Welcome to Dream Beauty Care</h1>
          <p>
            We believe every person deserves to feel beautiful and confident.
            Our beauty care studio offers relaxing treatments and
            professional beauty services.
          </p>
          <p>
            Our goal is to make every visit special with personal attention,
            quality products and a comfortable atmosphere.
          </p>
          <h5>Our Mission</h5>
          <p>To bring out your natural beauty with care and confidence.</p>
        </div>
      </div>
    </section>
  );
}

export default About;
