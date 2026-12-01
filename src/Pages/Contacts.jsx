
import React, { useState } from 'react';

function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    message: ''
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const text = `Hello Dream Beauty Care!
Name: ${form.name}
Email: ${form.email}
Phone: ${form.phone}
Service: ${form.service}
Date: ${form.date}
Message: ${form.message}`;

    const whatsappURL =
      `https://wa.me/919876543210?text=${encodeURIComponent(text)}`;

    window.open(whatsappURL, '_blank');
  };

  return (
    <section className="container py-5">
      <div className="text-center mb-4">
        <p className="subtitle">GET IN TOUCH</p>
        <h1 className="section-title">Book Your Appointment</h1>
        <p>Fill out the form and contact us on WhatsApp.</p>
      </div>

      <div className="row justify-content-center">
        <div className="col-lg-7">
          <form className="contact-form" onSubmit={handleSubmit}>
            <input className="form-control mb-3" name="name"
              placeholder="Your Name" value={form.name}
              onChange={handleChange} required />

            <input className="form-control mb-3" name="email"
              type="email" placeholder="Your Email" value={form.email}
              onChange={handleChange} required />

            <input className="form-control mb-3" name="phone"
              placeholder="Phone Number" value={form.phone}
              onChange={handleChange} required />

            <select className="form-select mb-3" name="service"
              value={form.service} onChange={handleChange} required>
              <option value="">Select Service</option>
              <option>Facial & Skin Care</option>
              <option>Bridal Makeup</option>
              <option>Hair Styling</option>
              <option>Party Makeup</option>
              <option>Hair Spa</option>
            </select>

            <input className="form-control mb-3" type="date"
              name="date" value={form.date} onChange={handleChange}
              required />

            <textarea className="form-control mb-3" rows="4"
              name="message" placeholder="Your Message"
              value={form.message} onChange={handleChange} />

            <button className="btn btn-pink w-100" type="submit">
              Book Appointment on WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
