
import React from 'react';
import { Link } from 'react-router-dom';

const services = [
  ['Facial & Skin Care', 'Deep cleansing and glowing skin treatments.'],
  ['Bridal Makeup', 'Elegant makeup for your wedding day.'],
  ['Hair Styling', 'Haircuts, styling and hair care.'],
  ['Manicure & Pedicure', 'Complete hand and foot care.'],
  ['Party Makeup', 'Glamorous looks for special occasions.'],
  ['Hair Spa', 'Relaxing hair nourishment treatments.']
];

function Services() {
  return (
    <section className="container py-5">
      <div className="text-center mb-5">
        <p className="subtitle">OUR EXPERTISE</p>
        <h1 className="section-title">Beauty Services</h1>
        <p>Discover our beauty and wellness treatments.</p>
      </div>

      <div className="row g-4">
        {services.map((service, index) => (
          <div className="col-md-4" key={index}>
            <div className="service-card h-100">
              <i className="bi bi-flower1 service-icon"></i>
              <h4>{service[0]}</h4>
              <p>{service[1]}</p>
              <Link to="/contact">Book Now →</Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
