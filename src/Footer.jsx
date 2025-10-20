import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-5 mt-5">
      <div className="container">
        <div className="row">
          <div className="col-lg-4 mb-4">
            <h5 className="fw-bold mb-3">💪 Fitness app</h5>
            <p className="text-light">
              Votre partenaire fitness pour une transformation complète du corps et de l'esprit.
            </p>
          </div>
          <div className="col-lg-4 mb-4">
            <h6 className="fw-bold mb-3">Contact</h6>
            <p className="mb-1">10 rue du Château</p>
            <p className="mb-1">75000 Paris, France</p>
            <p className="mb-1">fitness-app@gmail.com</p>
            <p className="mb-0">+216 51 506 709</p>
          </div>
          <div className="col-lg-4 mb-4">
            <h6 className="fw-bold mb-3">Horaires</h6>
            <p className="mb-1">Lun-Sam : 7h - 23h</p>
            <p className="mb-1">Dimanche : 10h - 17h</p>
          </div>
        </div>
        <hr className="my-4" />
        <div className="row align-items-center">
          <div className="col-md-6">
            <p className="mb-0">© 2025 par Fitness app</p>
          </div>
          <div className="col-md-6 text-md-end">
            <a href="#!" className="text-light text-decoration-none me-3">Mentions légales</a>
            <a href="#!" className="text-light text-decoration-none me-3">Politique de confidentialité</a>
            <a href="#!" className="text-light text-decoration-none">Conditions d'utilisation</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;