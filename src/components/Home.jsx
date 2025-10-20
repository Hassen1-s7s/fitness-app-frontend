import { Link } from 'react-router-dom';

const Home = () => {
  const scrollToBMI = () => {
    // الانتقال السلس لقسم الـBMI Calculator
    const bmiSection = document.getElementById('bmi-calculator');
    if (bmiSection) {
      bmiSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <div className="home-page" style={{ marginTop: '80px' }}>
      <section 
        className="hero py-5"
        style={{ 
          backgroundColor: '#344D59',
          backgroundImage: 'url(/img3.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundBlendMode: 'overlay'
        }}
      >
        <div className="container">
          <div className="row align-items-center min-vh-50 py-5">
            <div className="col-lg-6 text-white">
              <h1 className="display-4 fw-bold mb-4">
                Welcome to Elite Edge Fitness
              </h1>
              <p className="lead mb-4" style={{ color: '#B8CBD0' }}>
                Start your journey towards a healthier and fitter life with our professional training programs
              </p>
              <div className="hero-buttons d-flex gap-3">
                <Link 
                  to="/signup" 
                  className="btn btn-lg px-4 py-2 fw-bold"
                  style={{ 
                    backgroundColor: '#137C8B',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: '8px'
                  }}
                >
                  Join Us
                </Link>
                <Link 
                  to="/profile" 
                  className="btn btn-lg px-4 py-2 fw-bold"
                  style={{ 
                    backgroundColor: '#709CA7',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: '8px'
                  }}
                >
                  Profile
                </Link>
              </div>
            </div>
            <div className="col-lg-6 text-center">
              <img 
                src="/img5.jpg" 
                alt="Fitness Stats" 
                className="img-fluid rounded shadow"
                style={{ maxHeight: '400px' }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="features py-5" style={{ backgroundColor: '#B8CBD0' }}>
        <div className="container">
          <div className="row text-center mb-5">
            <div className="col-12">
              <h2 className="fw-bold mb-3" style={{ color: '#344D59' }}>Our Features</h2>
              <p className="lead" style={{ color: '#7A90A4' }}>
                Everything you need to achieve your fitness goals
              </p>
            </div>
          </div>
          <div className="row g-4">
            <div className="col-md-4">
              <div 
                className="card border-0 shadow-sm h-100 text-center p-4"
                style={{ backgroundColor: '#FFFFFF' }}
              >
                <div className="mb-3">
                  <div 
                    className="rounded-circle d-inline-flex align-items-center justify-content-center"
                    style={{
                      width: '80px',
                      height: '80px',
                      backgroundColor: '#137C8B'
                    }}
                  >
                    <span className="fs-3 text-white">📊</span>
                  </div>
                </div>
                <h5 style={{ color: '#344D59' }}>BMI Calculator</h5>
                <p style={{ color: '#7A90A4' }}>
                  Calculate your Body Mass Index and get personalized health recommendations
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div 
                className="card border-0 shadow-sm h-100 text-center p-4"
                style={{ backgroundColor: '#FFFFFF' }}
              >
                <div className="mb-3">
                  <div 
                    className="rounded-circle d-inline-flex align-items-center justify-content-center"
                    style={{
                      width: '80px',
                      height: '80px',
                      backgroundColor: '#709CA7'
                    }}
                  >
                    <span className="fs-3 text-white">💪</span>
                  </div>
                </div>
                <h5 style={{ color: '#344D59' }}>Training Plans</h5>
                <p style={{ color: '#7A90A4' }}>
                  Custom workout programs designed specifically for your fitness goals
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div 
                className="card border-0 shadow-sm h-100 text-center p-4"
                style={{ backgroundColor: '#FFFFFF' }}
              >
                <div className="mb-3">
                  <div 
                    className="rounded-circle d-inline-flex align-items-center justify-content-center"
                    style={{
                      width: '80px',
                      height: '80px',
                      backgroundColor: '#7A90A4'
                    }}
                  >
                    <span className="fs-3 text-white">🥗</span>
                  </div>
                </div>
                <h5 style={{ color: '#344D59' }}>Nutrition Guide</h5>
                <p style={{ color: '#7A90A4' }}>
                  Professional nutritional advice to help you achieve optimal results
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
 
      <section className="stats py-5" style={{ backgroundColor: '#344D59' }}>
        <div className="container">
          <div className="row text-center mb-5">
            <div className="col-12">
              <h2 className="fw-bold mb-3 text-white">Our Statistics</h2>
              <p className="lead" style={{ color: '#B8CBD0' }}>
                Join our successful fitness community
              </p>
            </div>
          </div>
          <div className="row g-4">
            <div className="col-md-4 text-center">
              <div className="text-white">
                <h1 className="display-3 fw-bold mb-2" style={{ color: '#137C8B' }}>500+</h1>
                <h5 style={{ color: '#B8CBD0' }}>Active Members</h5>
                <p style={{ color: '#709CA7' }}>
                  Join our growing community of fitness enthusiasts
                </p>
              </div>
            </div>
            <div className="col-md-4 text-center">
              <div className="text-white">
                <h1 className="display-3 fw-bold mb-2" style={{ color: '#709CA7' }}>95%</h1>
                <h5 style={{ color: '#B8CBD0' }}>Success Rate</h5>
                <p style={{ color: '#709CA7' }}>
                  Our members achieve their fitness goals effectively
                </p>
              </div>
            </div>
            <div className="col-md-4 text-center">
              <div className="text-white">
                <h1 className="display-3 fw-bold mb-2" style={{ color: '#7A90A4' }}>50+</h1>
                <h5 style={{ color: '#B8CBD0' }}>Professional Coaches</h5>
                <p style={{ color: '#709CA7' }}>
                  Certified trainers to guide you every step of the way
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bmi-preview py-5" style={{ backgroundColor: '#B8CBD0' }}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4">
              <img 
                src="/bmi.jpg" 
                alt="BMI Calculator" 
                className="img-fluid rounded shadow"
                style={{ maxHeight: '400px' }}
              />
            </div>
            <div className="col-lg-6">
              <h2 className="fw-bold mb-4" style={{ color: '#344D59' }}>
                Calculate Your BMI
              </h2>
              <p className="mb-4" style={{ color: '#7A90A4' }}>
                Use our advanced BMI calculator to track your health progress and get personalized recommendations for your fitness journey.
              </p>
              {/* غير الزر من Link إلى button */}
              <button
                onClick={scrollToBMI}
                className="btn btn-lg px-4 py-2 fw-bold"
                style={{ 
                  backgroundColor: '#137C8B',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '8px',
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
                Calculate Now
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;               