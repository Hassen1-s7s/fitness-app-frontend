import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

const Profile = () => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchUserProfile();
  }, []);

  const fetchUserProfile = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        toast.warning('Please login first');
        navigate('/signup');
        return;
      }

      const response = await axios.get('http://localhost:9996/api/auth/profile', {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (response.data.success) {
        setUserData(response.data.user);
      }
    } catch (error) {
      console.error('Profile error:', error);
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = () => {
    localStorage.removeItem('token');
    toast.success('Signed out successfully');
    navigate('/signup');
  };

  const handleViewPlan = () => {
    toast.info('Your personalized fitness plan is ready!');
  };
  const getBMIPlan = (bmi) => {
    if (bmi < 18.5) return "Weight Gain & Muscle Building Plan";
    if (bmi < 25) return "Maintenance & Body Toning Plan";
    if (bmi < 30) return "Weight Loss & Fitness Plan";
    return "Intensive Weight Loss & Health Plan";
  };
  const getPlanDescription = (bmi) => {
    if (bmi < 18.5) return "Focus on strength training and calorie surplus nutrition to build healthy muscle mass.";
    if (bmi < 25) return "Maintain your healthy weight with balanced workouts and proper nutrition.";
    if (bmi < 30) return "Cardio and strength training combination for effective and sustainable weight loss.";
    return "Comprehensive program focusing on significant weight loss and overall health improvement.";
  };
  const getPlanColor = (bmi) => {
    if (bmi < 18.5) return '#FFA726'; 
    if (bmi < 25) return '#4CAF50';  
    if (bmi < 30) return '#2196F3';  
    return '#F44336';             
  };
  const getPlanIcon = (bmi) => {
    if (bmi < 18.5) return '💪';
    if (bmi < 25) return '⚖️';
    if (bmi < 30) return '🔥';
    return '❤️';
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100" style={{ backgroundColor: '#F7F6CF' }}>
        <div className="text-center">
          <div className="spinner-border" style={{ color: '#5784BA' }} role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3" style={{ color: '#5784BA' }}>Loading data...</p>
        </div>
      </div>
    );
  }

  if (!userData) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100" style={{ backgroundColor: '#F7F6CF' }}>
        <div className="text-center">
          <div className="alert alert-warning">
            <h4>⚠️ No data available</h4>
            <p>Unable to load profile data</p>
            <button 
              onClick={fetchUserProfile} 
              className="btn mt-2"
              style={{ backgroundColor: '#5784BA', color: 'white', border: 'none' }}
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: '#F7F6CF', minHeight: '100vh' }}>
      <nav className="navbar navbar-expand-lg" style={{ backgroundColor: '#5784BA' }}>
        <div className="container">
          <span className="navbar-brand text-white fw-bold">
            <i className="fas fa-dumbbell me-2"></i>
            Fitness App
          </span>
          <div className="navbar-nav ms-auto">
            <button 
              className="btn btn-sm"
              onClick={handleSignOut}
              style={{ 
                backgroundColor: '#F4CFDF', 
                color: '#5784BA',
                border: 'none',
                fontWeight: '600'
              }}
            >
              <i className="fas fa-sign-out-alt me-1"></i>
              Sign Out
            </button>
          </div>
        </div>
      </nav>

      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="card shadow-lg border-0 rounded-3">
              <div className="card-header text-center py-4" style={{ backgroundColor: '#B6D8F2', border: 'none' }}>
                <div className="d-flex justify-content-center mb-3">
                  <div 
                    className="rounded-circle d-flex align-items-center justify-content-center"
                    style={{
                      width: '100px',
                      height: '100px',
                      backgroundColor: '#F4CFDF',
                      border: '4px solid #5784BA'
                    }}
                  >
                    <span className="fs-2" style={{ color: '#5784BA' }}>👤</span>
                  </div>
                </div>
                <h2 className="fw-bold mb-2" style={{ color: '#5784BA' }}>Hello {userData.name} 😊</h2>
                <p className="mb-0" style={{ color: '#5784BA', opacity: '0.8' }}>{userData.email}</p>
              </div>

              <div className="card-body p-4">
                <div className="row g-4">
                  <div className="col-12">
                    <div 
                      className="card border-0 rounded-3 p-4 text-center"
                      style={{ backgroundColor: '#F4CFDF' }}
                    >
                      <div className="mb-3">
                        <i className="fas fa-heartbeat fa-2x" style={{ color: '#5784BA' }}></i>
                      </div>
                      <h5 className="fw-bold mb-3" style={{ color: '#5784BA' }}>Body Mass Index</h5>
                      <div className="d-flex align-items-center justify-content-center">
                        <h1 className="display-4 fw-bold me-3" style={{ color: '#5784BA' }}>
                          {userData.bmi || '--'}
                        </h1>
                        <div className="text-start">
                          <small 
                            className="badge px-3 py-2 fw-normal"
                            style={{ 
                              backgroundColor: '#5784BA', 
                              color: 'white',
                              fontSize: '0.8rem'
                            }}
                          >
                            {userData.bmi ? getBMICategory(userData.bmi) : 'Not calculated'}
                          </small>
                        </div>
                      </div>
                    </div>
                  </div>
                  {userData.weight && (
                    <div className="col-12">
                      <div 
                        className="card border-0 rounded-3 p-4 text-center"
                        style={{ backgroundColor: '#9AC8EB' }}
                      >
                        <div className="mb-3">
                          <i className="fas fa-weight fa-2x" style={{ color: '#5784BA' }}></i>
                        </div>
                        <h5 className="fw-bold mb-2" style={{ color: '#5784BA' }}>Current Weight</h5>
                        <h2 className="fw-bold mb-0" style={{ color: '#5784BA' }}>
                          {userData.weight} kg
                        </h2>
                      </div>
                    </div>
                  )}
                  {userData.bmi && (
                    <div className="col-12">
                      <div 
                        className="card border-0 rounded-3 p-4 text-center"
                        style={{ 
                          backgroundColor: '#FFFFFF',
                          border: `3px solid ${getPlanColor(userData.bmi)}`,
                          boxShadow: `0 4px 15px ${getPlanColor(userData.bmi)}33`
                        }}
                      >
                        <div className="mb-3">
                          <span className="fs-1">{getPlanIcon(userData.bmi)}</span>
                        </div>
                        <h5 className="fw-bold mb-3" style={{ color: '#5784BA' }}>Your Personalized Plan</h5>
                        <h4 
                          className="fw-bold mb-3"
                          style={{ color: getPlanColor(userData.bmi) }}
                        >
                          {getBMIPlan(userData.bmi)}
                        </h4>
                        <p style={{ color: '#5784BA' }} className="mb-3">
                          {getPlanDescription(userData.bmi)}
                        </p>
                        <div className="row text-center mt-4">
                          <div className="col-4">
                            <small style={{ color: '#709CA7', display: 'block' }}>Workouts</small>
                            <strong style={{ color: getPlanColor(userData.bmi) }}>
                              {userData.bmi < 18.5 ? '4/week' : 
                               userData.bmi < 25 ? '3/week' : 
                               userData.bmi < 30 ? '5/week' : '6/week'}
                            </strong>
                          </div>
                          <div className="col-4">
                            <small style={{ color: '#709CA7', display: 'block' }}>Duration</small>
                            <strong style={{ color: getPlanColor(userData.bmi) }}>
                              {userData.bmi < 18.5 ? '45-60min' : 
                               userData.bmi < 25 ? '30-45min' : 
                               userData.bmi < 30 ? '60-75min' : '75-90min'}
                            </strong>
                          </div>
                          <div className="col-4">
                            <small style={{ color: '#709CA7', display: 'block' }}>Focus</small>
                            <strong style={{ color: getPlanColor(userData.bmi) }}>
                              {userData.bmi < 18.5 ? 'Strength' : 
                               userData.bmi < 25 ? 'Balance' : 
                               userData.bmi < 30 ? 'Cardio' : 'Health'}
                            </strong>
                          </div>
                        </div>

                        <button 
                          className="btn mt-4"
                          onClick={handleViewPlan}
                          style={{ 
                            backgroundColor: getPlanColor(userData.bmi),
                            color: '#FFFFFF',
                            border: 'none',
                            borderRadius: '8px',
                            padding: '12px 30px',
                            fontWeight: '600',
                            transition: 'all 0.3s ease'
                          }}
                          onMouseEnter={(e) => {
                            e.target.style.transform = 'translateY(-2px)';
                            e.target.style.boxShadow = `0 6px 20px ${getPlanColor(userData.bmi)}66`;
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.transform = 'translateY(0)';
                            e.target.style.boxShadow = 'none';
                          }}
                        >
                          <i className="fas fa-dumbbell me-2"></i>
                          View Full Plan
                        </button>
                      </div>
                    </div>
                  )}

                </div>
                <div className="text-center mt-5 pt-3">
                  <button 
                    className="btn btn-lg px-5 py-3 fw-bold"
                    onClick={handleSignOut}
                    style={{ 
                      backgroundColor: '#FF6B6B',
                      color: '#FFFFFF',
                      border: 'none',
                      borderRadius: '10px',
                      fontSize: '1.1rem',
                      transition: 'all 0.3s ease',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '10px',
                      margin: '0 auto'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = '#FF5252';
                      e.target.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = '#FF6B6B';
                      e.target.style.transform = 'translateY(0)';
                    }}
                  >
                    <i className="fas fa-sign-out-alt"></i>
                    Sign Out
                  </button>
                  <p className="text-muted mt-2 small">Secure logout from your account</p>
                </div>

              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
const getBMICategory = (bmi) => {
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
};

export default Profile;