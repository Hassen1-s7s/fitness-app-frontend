import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Hero = () => {
  const navigate = useNavigate();

  const handleDiscoverPlan = () => {
    const token = localStorage.getItem('token');
    
    if (!token) {
      toast.info('Please sign up or login to get your personalized fitness plan');
      navigate('/signup');
      return;
    }
    navigate('/profile');
  };

  const getBMIPlan = (bmi) => {
    if (bmi < 18.5) return "Weight Gain Plan";
    if (bmi < 25) return "Maintenance & Toning Plan";
    if (bmi < 30) return "Weight Loss Plan";
    return "Intensive Weight Loss Plan";
  };

  return (
    <section 
      className="py-5"
      style={{ 
        backgroundColor: '#344D59',
        backgroundImage: 'url(/img3.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundBlendMode: 'overlay',
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center'
      }}
    >
      <div className="container">
        <div className="row justify-content-center text-center text-white">
          <div className="col-lg-8">
            <div className="mb-4">
              <h1 
                className="display-1 fw-bold mb-3"
                style={{ color: '#B8CBD0' }}
              >
                LET'S GET
              </h1>
              <h1 
                className="display-1 fw-bold mb-4"
                style={{ color: '#137C8B' }}
              >
                MOVING
              </h1>
            </div>

            <div className="mb-5">
              <p 
                className="fs-3 fw-light mb-2"
                style={{ color: '#B8CBD0' }}
              >
                Your Journey to Fitness Starts Here
              </p>
              <p 
                className="fs-4 fw-light"
                style={{ color: '#709CA7' }}
              >
                Get Your Personalized Workout Plan Based on Your BMI
              </p>
            </div>

            <div className="d-flex gap-4 justify-content-center flex-wrap">
              <Link 
                to="/signup"
                className="btn btn-lg px-5 py-3 fw-bold"
                style={{ 
                  backgroundColor: '#137C8B',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '10px',
                  fontSize: '1.2rem',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = '#0F6A7A';
                  e.target.style.transform = 'translateY(-3px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = '#137C8B';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                Start Your Journey
              </Link>
              
              <button
                onClick={handleDiscoverPlan}
                className="btn btn-lg px-5 py-3 fw-bold"
                style={{ 
                  backgroundColor: '#709CA7',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '10px',
                  fontSize: '1.2rem',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = '#5D8A95';
                  e.target.style.transform = 'translateY(-3px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = '#709CA7';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                Discover Your Plan
              </button>
            </div>
            <div className="mt-5">
              <div className="row justify-content-center">
                <div className="col-md-8">
                  <div 
                    className="p-4 rounded"
                    style={{ backgroundColor: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)' }}
                  >
                    <h5 style={{ color: '#B8CBD0' }}>Personalized Plans Based on Your BMI</h5>
                    <div className="row text-center mt-3">
                      <div className="col-6 col-md-3 mb-3">
                        <small style={{ color: '#137C8B' }}>BMI &lt; 18.5</small>
                        <br />
                        <small style={{ color: '#709CA7' }}>Weight Gain</small>
                      </div>
                      <div className="col-6 col-md-3 mb-3">
                        <small style={{ color: '#137C8B' }}>BMI 18.5-25</small>
                        <br />
                        <small style={{ color: '#709CA7' }}>Toning</small>
                      </div>
                      <div className="col-6 col-md-3 mb-3">
                        <small style={{ color: '#137C8B' }}>BMI 25-30</small>
                        <br />
                        <small style={{ color: '#709CA7' }}>Weight Loss</small>
                      </div>
                      <div className="col-6 col-md-3 mb-3">
                        <small style={{ color: '#137C8B' }}>BMI &gt; 30</small>
                        <br />
                        <small style={{ color: '#709CA7' }}>Intensive Loss</small>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;