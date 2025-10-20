import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const WorkoutSessions = () => {
  const navigate = useNavigate();
  const [selectedProgram, setSelectedProgram] = useState(null);

  const bootcamps = [
    {
      id: 1,
      title: "High Intensity Interval Training",
      description: "Burn maximum calories in minimum time with our intense HIIT sessions designed for fast results.",
      icon: "⚡",
      duration: "30-45 min",
      intensity: "High",
      calories: "400-600"
    },
    {
      id: 2,
      title: "Strength & Conditioning",
      description: "Build muscle and improve your overall strength with our professional weight training programs.",
      icon: "💪",
      duration: "45-60 min",
      intensity: "Medium",
      calories: "300-500"
    },
    {
      id: 3,
      title: "Cardio Blast Sessions",
      description: "Improve your cardiovascular health and endurance with our dynamic cardio workouts.",
      icon: "❤️",
      duration: "40-50 min",
      intensity: "Medium-High",
      calories: "500-700"
    },
    {
      id: 4,
      title: "Flexibility & Mobility",
      description: "Enhance your flexibility and prevent injuries with our specialized mobility training.",
      icon: "🧘",
      duration: "25-35 min",
      intensity: "Low",
      calories: "150-250"
    }
  ];

  const allPrograms = [
    ...bootcamps,
    {
      id: 5,
      title: "Yoga & Meditation",
      description: "Improve mental focus and physical flexibility with our yoga sessions.",
      icon: "🧘‍♀️",
      duration: "40-50 min",
      intensity: "Low",
      calories: "200-300"
    },
    {
      id: 6,
      title: "CrossFit Training",
      description: "High-intensity functional movement for overall fitness improvement.",
      icon: "🔥",
      duration: "50-60 min",
      intensity: "High",
      calories: "600-800"
    },
    {
      id: 7,
      title: "Pilates Core",
      description: "Strengthen your core and improve posture with Pilates exercises.",
      icon: "🌟",
      duration: "35-45 min",
      intensity: "Medium",
      calories: "250-400"
    },
    {
      id: 8,
      title: "Dance Fitness",
      description: "Fun dance workouts that burn calories and improve coordination.",
      icon: "💃",
      duration: "45-55 min",
      intensity: "Medium",
      calories: "400-600"
    }
  ];
  const handleFreeTrial = () => {
    const token = localStorage.getItem('token');
    
    if (!token) {
      toast.info("🎁 Sign up for a 7-day free trial with full access to all programs!");
      navigate('/signup');
      return;
    }
    toast.success("🎉 Your 7-day free trial has started! Full access granted.");
    setTimeout(() => {
      toast.info("📅 Free Trial Active: You have 7 days to explore all features!");
    }, 2000);
  };
  const handleViewAllPrograms = () => {
    setSelectedProgram("all");
    toast.info("💪 Browse all our fitness programs below!");
    setTimeout(() => {
      const programsSection = document.getElementById('all-programs-section');
      if (programsSection) {
        programsSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 500);
  };
  const handleJoinSession = () => {
    const token = localStorage.getItem('token');
    
    if (!token) {
      toast.warning("Please sign up first to join training sessions");
      navigate('/signup');
      return;
    }

    toast.success("✅ You've joined the Top Workout Session! Check your profile for details.");
  };
  const handleLearnMore = (bootcamp) => {
    setSelectedProgram(bootcamp.id);
    toast.info(`📖 Learn more about ${bootcamp.title}`);
    setTimeout(() => {
      toast.success(`🏋️ ${bootcamp.title}: ${bootcamp.duration} | ${bootcamp.intensity} Intensity`);
    }, 1000);
  };

  return (
    <section className="py-5" style={{ backgroundColor: '#F7F6CF' }}>
      <div className="container">
        <div className="row align-items-center mb-5 py-4">
          <div className="col-lg-6 mb-4">
            <h1 className="fw-bold mb-4" style={{ color: '#344D59', fontSize: '2.5rem' }}>
              TOP WORKOUT SESSION
            </h1>
            <p className="fs-5 mb-4" style={{ color: '#7A90A4', lineHeight: '1.6' }}>
              Discover our most popular training sessions designed to transform 
              your body and boost your fitness level with proven results.
            </p>
            <button 
              className="btn btn-lg px-4 py-2 fw-bold"
              onClick={handleJoinSession}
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
              Join Session
            </button>
          </div>
          <div className="col-lg-6">
            <img 
              src="/img5.jpg" 
              alt="Top Workout Session" 
              className="img-fluid rounded shadow"
              style={{ 
                maxHeight: '400px',
                width: '100%',
                objectFit: 'cover'
              }}
            />
          </div>
        </div>
        <div className="row py-4">
          <div className="col-12 text-center mb-5">
            <h1 className="fw-bold mb-3" style={{ color: '#344D59', fontSize: '2.5rem' }}>
              FEATURED BOOTCAMPS
            </h1>
            <p className="fs-5 mx-auto" style={{ color: '#7A90A4', maxWidth: '600px', lineHeight: '1.6' }}>
              Choose from our specialized bootcamp programs designed to target 
              specific fitness goals and deliver exceptional results.
            </p>
          </div>
        </div>

        <div className="row g-4">
          {bootcamps.map((bootcamp) => (
            <div key={bootcamp.id} className="col-md-6 col-lg-3">
              <div 
                className="card border-0 shadow-sm h-100 p-4"
                style={{ 
                  backgroundColor: selectedProgram === bootcamp.id ? '#F4CFDF' : '#FFFFFF',
                  transition: 'all 0.3s ease',
                  borderRadius: '12px'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = '0 12px 25px rgba(0,0,0,0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
                }}
              >
                <div 
                  className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                  style={{
                    width: '60px',
                    height: '60px',
                    backgroundColor: '#B8CBD0',
                    fontSize: '1.5rem'
                  }}
                >
                  {bootcamp.icon}
                </div>
                <h5 className="fw-bold mb-3" style={{ color: '#344D59', minHeight: '60px' }}>
                  {bootcamp.title}
                </h5>
                <p style={{ color: '#7A90A4', lineHeight: '1.5' }}>
                  {bootcamp.description}
                </p>
                <div className="mt-3 mb-3">
                  <small style={{ color: '#137C8B', display: 'block' }}>
                    ⏱️ {bootcamp.duration}
                  </small>
                  <small style={{ color: '#709CA7', display: 'block' }}>
                    🔥 {bootcamp.intensity} Intensity
                  </small>
                  <small style={{ color: '#7A90A4', display: 'block' }}>
                    💪 {bootcamp.calories} calories
                  </small>
                </div>

                <button 
                  className="btn btn-sm mt-auto align-self-start"
                  onClick={() => handleLearnMore(bootcamp)}
                  style={{ 
                    backgroundColor: '#709CA7',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: '6px',
                    padding: '8px 16px',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = '#5D8A95';
                    e.target.style.transform = 'scale(1.05)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = '#709CA7';
                    e.target.style.transform = 'scale(1)';
                  }}
                >
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>
        {selectedProgram === "all" && (
          <div id="all-programs-section" className="mt-5 pt-5">
            <div className="row">
              <div className="col-12 text-center mb-5">
                <h2 className="fw-bold" style={{ color: '#344D59' }}>
                  ALL FITNESS PROGRAMS
                </h2>
                <p style={{ color: '#7A90A4' }}>
                  Discover our complete collection of fitness programs
                </p>
              </div>
            </div>
            <div className="row g-4">
              {allPrograms.map((program) => (
                <div key={program.id} className="col-md-6 col-lg-3">
                  <div className="card border-0 shadow-sm h-100 p-3">
                    <div className="text-center mb-3">
                      <span className="fs-2">{program.icon}</span>
                    </div>
                    <h6 className="fw-bold text-center" style={{ color: '#344D59' }}>
                      {program.title}
                    </h6>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        <div className="text-center mt-5 pt-4">
          <button 
            className="btn btn-lg px-5 py-3 fw-bold mx-2 mb-2"
            onClick={handleViewAllPrograms}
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
            View All Programs
          </button>
          
          <button 
            className="btn btn-lg px-5 py-3 fw-bold mx-2 mb-2"
            onClick={handleFreeTrial}
            style={{ 
              backgroundColor: '#709CA7',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '8px',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#28a745';
              e.target.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = '#28a745';
              e.target.style.transform = 'translateY(0)';
            }}
          >
            🎁 Free Trial - 7 Days
          </button>
        </div>

      </div>
    </section>
  );
};
export default WorkoutSessions;