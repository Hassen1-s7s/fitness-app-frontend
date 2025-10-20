import React from "react";

const Gallery = () => {
  const gallery = [
    "/img1.webp",
    "/img2.jpg", 
    "/img3.jpg",
    "/img4.jpg",
    "/img7.jpg",
    "/img8.jpg",
    "/img5.jpg",
    "/img6.jpg",
  ];

  return (
    <section className="py-5" style={{ backgroundColor: '#B8CBD0' }}>
      <div className="container">
        <div className="row text-center mb-5">
          <div className="col-12">
            <h1 className="fw-bold mb-3" style={{ color: '#344D59' }}>
              BETTER BEATS BEST
            </h1>
            <p className="lead" style={{ color: '#7A90A4' }}>
              Discover our fitness community in action
            </p>
          </div>
        </div>

        <div className="row g-3">
          {gallery.map((image, index) => (
            <div key={index} className="col-md-6 col-lg-3">
              <div 
                className="card border-0 shadow-sm overflow-hidden"
                style={{ 
                  backgroundColor: '#FFFFFF',
                  transition: 'transform 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <img 
                  src={image} 
                  alt={`Gallery ${index + 1}`}
                  className="card-img-top"
                  style={{ 
                    height: '250px', 
                    objectFit: 'cover',
                    width: '100%'
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-5">
          <button 
            className="btn btn-lg px-5 fw-bold"
            style={{ 
              backgroundColor: '#137C8B',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '8px'
            }}
          >
            View More Photos
          </button>
        </div>
      </div>
    </section>
  );
};

export default Gallery;