
import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <>
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center min-vh-75">
            <div className="col-lg-6 hero-content">
              <p className="subtitle">WELCOME TO DREAM BEAUTY CARE</p>
              <h1>Discover Your Natural Beauty</h1>
              <p>
                Experience luxury beauty treatments, professional
                skincare and complete beauty care.
              </p>
              <Link to="/services" className="btn btn-pink me-2">
                Explore Services
              </Link>
              <Link to="/contact" className="btn btn-outline-dark">
                Book Now
              </Link>
            </div>
            <div className="col-lg-6">
              <img
                src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=900"
                alt="Beauty skincare treatment"
                className="hero-image"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="container py-5 text-center">
        <p className="subtitle">WHAT WE OFFER</p>
        <h2 className="section-title">Our Beauty Services</h2>
        <div className="row g-4 mt-3">
          {[
            ['Facial Treatment', 'Relax and refresh your skin.'],
            ['Bridal Makeup', 'Look stunning on your special day.'],
            ['Hair Styling', 'Beautiful styles for every occasion.']
          ].map((item, index) => (
            <div className="col-md-4" key={index}>
              <div className="service-card">
                <i className="bi bi-stars service-icon"></i>
                <h4>{item[0]}</h4>
                <p>{item[1]}</p>
                <Link to="/services">Learn More →</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="offer-section text-center py-5">
        <div className="container">
          <h2>Feel Beautiful. Feel Confident.</h2>
          <p>Give yourself the beauty care you deserve.</p>
          <Link to="/contact" className="btn btn-light">
            Book Your Appointment
          </Link>
        </div>
      </section>
    </>
  );
}

export default Home;
