import React from "react";
import { Link } from "react-router-dom";

const Pricing = () => {
  const pricing = [
    {
      imgUrl: "/pricing.jpg",
      title: "QUARTERLY",
      price: 300,
      length: 3,
      popular: false,
      features: [
        "Full Equipment Access",
        "All Day Free Training",
        "Locker Room Access",
        "Basic Skilled Support",
        "10 Days Freezing Option"
      ]
    },
    {
      imgUrl: "/pricing.jpg",
      title: "HALF_YEARLY",
      price: 600,
      length: 6,
      popular: true,
      features: [
        "Full Equipment Access",
        "All Day Free Training",
        "Locker Room Access",
        "24/7 Skilled Support",
        "20 Days Freezing Option",
        "2 Personal Training Sessions"
      ]
    },
    {
      imgUrl: "/pricing.jpg",
      title: "YEARLY",
      price: 1200,
      length: 12,
      popular: false,
      features: [
        "Full Equipment Access",
        "All Day Free Training",
        "Locker Room Access",
        "24/7 Skilled Support",
        "30 Days Freezing Option",
        "5 Personal Training Sessions",
        "Nutrition Plan Included",
        "Progress Tracking"
      ]
    },
  ];

  return (
    <section className="py-5" style={{ backgroundColor: '#B8CBD0' }}>
      <div className="container">
        <div className="row text-center mb-5">
          <div className="col-12">
            <h1 
              className="fw-bold mb-3"
              style={{ color: '#344D59', fontSize: '2.5rem' }}
            >
              Salle HASSEN FITNESS PLANS
            </h1>
            <p 
              className="fs-5 mx-auto"
              style={{ color: '#7A90A4', maxWidth: '600px' }}
            >
              Choose the perfect plan that fits your fitness journey and budget
            </p>
          </div>
        </div>


        <div className="row g-4 justify-content-center">
          {pricing.map((plan, index) => (
            <div key={index} className="col-md-6 col-lg-4">
              <div 
                className="card border-0 shadow-lg h-100 position-relative"
                style={{ 
                  backgroundColor: '#FFFFFF',
                  borderRadius: '15px',
                  transition: 'all 0.3s ease',
                  border: plan.popular ? '3px solid #137C8B' : 'none'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-10px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >

                {plan.popular && (
                  <div 
                    className="position-absolute top-0 start-50 translate-middle px-4 py-2 fw-bold"
                    style={{ 
                      backgroundColor: '#137C8B',
                      color: '#FFFFFF',
                      borderRadius: '0 0 15px 15px',
                      fontSize: '0.9rem',
                      zIndex: 1
                    }}
                  >
                    MOST POPULAR
                  </div>
                )}
                <img 
                  src={plan.imgUrl} 
                  alt={plan.title}
                  className="card-img-top"
                  style={{ 
                    height: '200px',
                    objectFit: 'cover',
                    borderTopLeftRadius: '15px',
                    borderTopRightRadius: '15px'
                  }}
                />


                <div 
                  className="card-body text-center p-4"
                  style={{ backgroundColor: plan.popular ? '#F7F6CF' : '#FFFFFF' }}
                >
                  <h4 
                    className="fw-bold mb-2"
                    style={{ color: '#344D59' }}
                  >
                    {plan.title.replace('_', ' ')} PACKAGE
                  </h4>
                  <div className="mb-3">
                    <h1 
                      className="fw-bold mb-1"
                      style={{ color: '#137C8B', fontSize: '2.5rem' }}
                    >
                      DT {plan.price.toLocaleString()}
                    </h1>
                    <p style={{ color: '#7A90A4' }}>
                      For {plan.length} Months
                    </p>
                  </div>

                  <div className="text-start mb-4">
                    {plan.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="d-flex align-items-center mb-2">
                        <div 
                          className="rounded-circle d-flex align-items-center justify-content-center me-3"
                          style={{
                            width: '20px',
                            height: '20px',
                            backgroundColor: '#137C8B',
                            flexShrink: 0
                          }}
                        >
                          <span style={{ color: '#FFFFFF', fontSize: '12px' }}>✓</span>
                        </div>
                        <span style={{ color: '#344D59', fontSize: '0.9rem' }}>
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>


                  <Link 
                    to="/signup"
                    className="btn w-100 py-3 fw-bold"
                    style={{ 
                      backgroundColor: plan.popular ? '#137C8B' : '#709CA7',
                      color: '#FFFFFF',
                      border: 'none',
                      borderRadius: '10px',
                      fontSize: '1.1rem',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = '#0F6A7A';
                      e.target.style.transform = 'scale(1.05)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = plan.popular ? '#137C8B' : '#709CA7';
                      e.target.style.transform = 'scale(1)';
                    }}
                  >
                    Join Now
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>


        <div className="text-center mt-5">
          <p style={{ color: '#7A90A4' }}>
            🔒 All plans include a 7-day money-back guarantee
          </p>
          <p style={{ color: '#7A90A4', fontSize: '0.9rem' }}>
            Need help choosing? <Link to="/contact" style={{ color: '#137C8B', textDecoration: 'none' }}>Contact our team</Link>
          </p>
        </div>

      </div>
    </section>
  );
};

export default Pricing;