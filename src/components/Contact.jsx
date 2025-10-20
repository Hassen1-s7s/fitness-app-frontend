import axios from "axios";
import React, { useState } from "react";
import { ClipLoader } from "react-spinners";
import { toast } from "react-toastify";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMail = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await axios.post(
        "http://localhost:9996/send/mail",
        {
          name,
          email,
          message,
        },
        {
          withCredentials: true,
          headers: { "Content-Type": "application/json" },
        }
      );
      setName("");
      setEmail("");
      setMessage("");
      toast.success(data.message);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      toast.error(error.response?.data?.message || "Failed to send message");
    }
  };

  return (
    <section 
      className="py-5"
      style={{ 
        backgroundColor: '#F7F6CF',
        minHeight: '100vh',
        marginTop: '80px'
      }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div 
              className="card border-0 shadow-lg"
              style={{ 
                backgroundColor: '#FFFFFF',
                borderRadius: '15px',
                overflow: 'hidden'
              }}
            >
              <div 
                className="card-header text-center py-4"
                style={{ 
                  backgroundColor: '#344D59',
                  border: 'none'
                }}
              >
                <h1 
                  className="fw-bold mb-0"
                  style={{ color: '#B8CBD0', fontSize: '2.2rem' }}
                >
                  CONTACT US
                </h1>
                <p 
                  className="mt-2 mb-0"
                  style={{ color: '#709CA7' }}
                >
                  Get in touch with our fitness experts
                </p>
              </div>
              <div className="card-body p-5">
                <form onSubmit={sendMail}>
                  <div className="mb-4">
                    <label 
                      className="form-label fw-bold mb-3"
                      style={{ color: '#344D59', fontSize: '1.1rem' }}
                    >
                      Full Name
                    </label>
                    <input
                      type="text"
                      className="form-control form-control-lg"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your full name"
                      required
                      style={{ 
                        border: '2px solid #B8CBD0',
                        borderRadius: '8px',
                        padding: '12px 15px',
                        fontSize: '1rem'
                      }}
                    />
                  </div>
                  <div className="mb-4">
                    <label 
                      className="form-label fw-bold mb-3"
                      style={{ color: '#344D59', fontSize: '1.1rem' }}
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      className="form-control form-control-lg"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      required
                      style={{ 
                        border: '2px solid #B8CBD0',
                        borderRadius: '8px',
                        padding: '12px 15px',
                        fontSize: '1rem'
                      }}
                    />
                  </div>
                  <div className="mb-5">
                    <label 
                      className="form-label fw-bold mb-3"
                      style={{ color: '#344D59', fontSize: '1.1rem' }}
                    >
                      Your Message
                    </label>
                    <textarea
                      className="form-control"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your fitness goals or any questions you have..."
                      required
                      rows="5"
                      style={{ 
                        border: '2px solid #B8CBD0',
                        borderRadius: '8px',
                        padding: '15px',
                        fontSize: '1rem',
                        resize: 'vertical'
                      }}
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn w-100 py-3 fw-bold"
                    style={{ 
                      backgroundColor: loading ? '#709CA7' : '#137C8B',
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
                      if (!loading) {
                        e.target.style.backgroundColor = '#0F6A7A';
                        e.target.style.transform = 'translateY(-2px)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!loading) {
                        e.target.style.backgroundColor = '#137C8B';
                        e.target.style.transform = 'translateY(0)';
                      }
                    }}
                  >
                    {loading && <ClipLoader size={25} color="#FFFFFF" />}
                    {loading ? "Sending..." : "Send Message"}
                  </button>

                </form>
              </div>
              <div 
                className="card-footer text-center py-3"
                style={{ 
                  backgroundColor: '#B8CBD0',
                  border: 'none'
                }}
              >
                <p 
                  className="mb-0"
                  style={{ color: '#344D59', fontSize: '0.9rem' }}
                >
                  💪 We typically respond within 24 hours
                </p>
              </div>

            </div>
            <div className="row mt-5 text-center">
              <div className="col-md-4 mb-3">
                <div 
                  className="p-4 rounded"
                  style={{ backgroundColor: '#FFFFFF' }}
                >
                  <div 
                    className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                    style={{
                      width: '60px',
                      height: '60px',
                      backgroundColor: '#137C8B'
                    }}
                  >
                    <span style={{ color: '#FFFFFF', fontSize: '1.5rem' }}>📧</span>
                  </div>
                  <h6 style={{ color: '#344D59' }}>Email</h6>
                  <p style={{ color: '#7A90A4' }}>hassenbenamira@gmail.com</p>
                </div>
              </div>
              <div className="col-md-4 mb-3">
                <div 
                  className="p-4 rounded"
                  style={{ backgroundColor: '#FFFFFF' }}
                >
                  <div 
                    className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                    style={{
                      width: '60px',
                      height: '60px',
                      backgroundColor: '#709CA7'
                    }}
                  >
                    <span style={{ color: '#FFFFFF', fontSize: '1.5rem' }}>📞</span>
                  </div>
                  <h6 style={{ color: '#344D59' }}>Phone</h6>
                  <p style={{ color: '#7A90A4' }}>+216 51506709</p>
                </div>
              </div>
              <div className="col-md-4 mb-3">
                <div 
                  className="p-4 rounded"
                  style={{ backgroundColor: '#FFFFFF' }}
                >
                  <div 
                    className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                    style={{
                      width: '60px',
                      height: '60px',
                      backgroundColor: '#7A90A4'
                    }}
                  >
                    <span style={{ color: '#FFFFFF', fontSize: '1.5rem' }}>🕒</span>
                  </div>
                  <h6 style={{ color: '#344D59' }}>Hours</h6>
                  <p style={{ color: '#7A90A4' }}>Mon-Sun: 6AM - 10PM</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
