
import React from 'react';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
      <div className="container">
        <Link className="navbar-brand brand-name" to="/">
          DREAM <span>BEAUTY CARE</span>
        </Link>

        <button className="navbar-toggler" type="button"
          data-bs-toggle="collapse" data-bs-target="#navbarMenu">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarMenu">
          <ul className="navbar-nav ms-auto align-items-lg-center">
            {[
              ['Home', '/'],
              ['About', '/about'],
              ['Services', '/services'],
              ['Products', '/products'],
              ['Gallery', '/gallery'],
              ['Contact', '/contact']
            ].map(([name, path]) => (
              <li className="nav-item" key={name}>
                <Link className="nav-link" to={path}>{name}</Link>
              </li>
            ))}
            <li className="nav-item ms-lg-3">
              <Link className="btn btn-pink" to="/contact">
                Book Appointment
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Header;
