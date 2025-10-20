import axios from 'axios';
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { ClipLoader } from 'react-spinners';

const Signup = () => {
  const [isLoading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    height: '',
    weight: '',
    gender: ''
  });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await axios.post('http://localhost:9996/api/auth/signup', formData);
      localStorage.setItem('token', response.data.token);
      toast.success('Registration successful!');
      navigate('/profile');
    } catch (error) {
      toast.error(error.response?.data?.message || 'An error occurred during registration');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div 
      className="d-flex justify-content-center align-items-center min-vh-100"
      style={{ 
        backgroundColor: '#F7F6CF',
        marginTop: '80px',
        padding: '2rem 0'
      }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            
            {/* بطاقة التسجيل */}
            <div 
              className="card border-0 shadow-lg"
              style={{ 
                backgroundColor: '#FFFFFF',
                borderRadius: '15px',
                overflow: 'hidden'
              }}
            >
              
              {/* رأس البطاقة */}
              <div 
                className="card-header text-center py-4"
                style={{ 
                  backgroundColor: '#344D59',
                  border: 'none'
                }}
              >
                <h2 
                  className="fw-bold mb-2"
                  style={{ color: '#B8CBD0', fontSize: '2rem' }}
                >
                  Create New Account
                </h2>
                <p 
                  className="mb-0"
                  style={{ color: '#709CA7' }}
                >
                  Start your fitness journey with us
                </p>
              </div>

              {/* جسم البطاقة */}
              <div className="card-body p-5">
                <form onSubmit={handleSubmit}>
                  
                  {/* الاسم الكامل */}
                  <div className="mb-4">
                    <label 
                      className="form-label fw-bold mb-3"
                      style={{ color: '#344D59', fontSize: '1.1rem' }}
                    >
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      className="form-control form-control-lg"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      style={{ 
                        border: '2px solid #B8CBD0',
                        borderRadius: '8px',
                        padding: '12px 15px',
                        fontSize: '1rem'
                      }}
                    />
                  </div>

                  {/* البريد الإلكتروني */}
                  <div className="mb-4">
                    <label 
                      className="form-label fw-bold mb-3"
                      style={{ color: '#344D59', fontSize: '1.1rem' }}
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      className="form-control form-control-lg"
                      placeholder="Enter your email address"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      style={{ 
                        border: '2px solid #B8CBD0',
                        borderRadius: '8px',
                        padding: '12px 15px',
                        fontSize: '1rem'
                      }}
                    />
                  </div>

                  {/* كلمة المرور */}
                  <div className="mb-4">
                    <label 
                      className="form-label fw-bold mb-3"
                      style={{ color: '#344D59', fontSize: '1.1rem' }}
                    >
                      Password
                    </label>
                    <input
                      type="password"
                      name="password"
                      className="form-control form-control-lg"
                      placeholder="Create a strong password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                      style={{ 
                        border: '2px solid #B8CBD0',
                        borderRadius: '8px',
                        padding: '12px 15px',
                        fontSize: '1rem'
                      }}
                    />
                  </div>

                  {/* البيانات البدنية */}
                  <div className="row g-3 mb-4">
                    <div className="col-md-4">
                      <label 
                        className="form-label fw-bold mb-3"
                        style={{ color: '#344D59', fontSize: '1rem' }}
                      >
                        Height (cm)
                      </label>
                      <input
                        type="number"
                        name="height"
                        className="form-control"
                        placeholder="Height"
                        value={formData.height}
                        onChange={handleChange}
                        required
                        style={{ 
                          border: '2px solid #B8CBD0',
                          borderRadius: '8px',
                          padding: '10px 12px'
                        }}
                      />
                    </div>
                    <div className="col-md-4">
                      <label 
                        className="form-label fw-bold mb-3"
                        style={{ color: '#344D59', fontSize: '1rem' }}
                      >
                        Weight (kg)
                      </label>
                      <input
                        type="number"
                        name="weight"
                        className="form-control"
                        placeholder="Weight"
                        value={formData.weight}
                        onChange={handleChange}
                        required
                        style={{ 
                          border: '2px solid #B8CBD0',
                          borderRadius: '8px',
                          padding: '10px 12px'
                        }}
                      />
                    </div>
                    <div className="col-md-4">
                      <label 
                        className="form-label fw-bold mb-3"
                        style={{ color: '#344D59', fontSize: '1rem' }}
                      >
                        Gender
                      </label>
                      <select
                        name="gender"
                        className="form-select"
                        value={formData.gender}
                        onChange={handleChange}
                        required
                        style={{ 
                          border: '2px solid #B8CBD0',
                          borderRadius: '8px',
                          padding: '10px 12px'
                        }}
                      >
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                      </select>
                    </div>
                  </div>

                  {/* زر التسجيل */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="btn w-100 py-3 fw-bold"
                    style={{ 
                      backgroundColor: isLoading ? '#709CA7' : '#137C8B',
                      color: '#FFFFFF',
                      border: 'none',
                      borderRadius: '10px',
                      fontSize: '1.2rem',
                      transition: 'all 0.3s ease',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      gap: '15px'
                    }}
                    onMouseEnter={(e) => {
                      if (!isLoading) {
                        e.target.style.backgroundColor = '#0F6A7A';
                        e.target.style.transform = 'translateY(-2px)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isLoading) {
                        e.target.style.backgroundColor = '#137C8B';
                        e.target.style.transform = 'translateY(0)';
                      }
                    }}
                  >
                    {isLoading && <ClipLoader size={25} color="#FFFFFF" />}
                    {isLoading ? "Creating Account..." : "Create Account"}
                  </button>

                </form>

                {/* رابط تسجيل الدخول */}
                <div className="text-center mt-4">
                  <p style={{ color: '#7A90A4' }}>
                    Already have an account?{' '}
                    <Link 
                      to="/profile"
                      style={{ 
                        color: '#137C8B',
                        textDecoration: 'none',
                        fontWeight: '600'
                      }}
                    >
                      Sign In
                    </Link>
                  </p>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;   