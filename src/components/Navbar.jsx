import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav 
      className="navbar navbar-expand-lg navbar-dark fixed-top"
      style={{ backgroundColor: '#344D59', padding: '0.8rem 0' }}
    >
      <div className="container">
        <Link 
          className="navbar-brand fw-bold fs-3 d-flex align-items-center" 
          to="/"
          style={{ color: '#B8CBD0' }}
        >
          <span className="me-2">💪</span>
          Fitness App
        </Link>
        
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
          style={{ borderColor: '#B8CBD0' }}
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item mx-2">
              <Link 
                className="nav-link fw-medium" 
                to="/"
                style={{ color: '#B8CBD0', fontSize: '1.1rem' }}
              >
                Accueil
              </Link>
            </li>
            
            <li className="nav-item mx-2">
              <Link 
                className="nav-link fw-medium" 
                to="/contact"
                style={{ color: '#B8CBD0', fontSize: '1.1rem' }}
              >
                Contact
              </Link>
            </li>
            
            <li className="nav-item mx-2">
              <Link 
                className="nav-link fw-medium" 
                to="/profile"
                style={{ color: '#B8CBD0', fontSize: '1.1rem' }}
              >
                Connexion
              </Link>
            </li>
          
            <li className="nav-item mx-2">
              <Link 
                className="btn px-4 py-2 fw-bold" 
                to="/signup"
                style={{ 
                  backgroundColor: '#137C8B',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '1.1rem',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = '#0F6A7A';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = '#137C8B';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                Commencer
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;