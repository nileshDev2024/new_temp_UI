import React from "react";

const Hero = () => {
  return (
    <section className="hero-section d-flex align-items-center">
      <div className="container">
        <div className="row align-items-center">
          
          {/* Left Side: Image with Floating Elements */}
          <div className="col-lg-6 position-relative text-center mb-5 mb-lg-0">
            <div className="hero-image-wrapper">
              <img 
                src="https://vughy.com/images/hero-2-img.png" 
                alt="Travel Business" 
                className="img-fluid main-hero-img"
              />
            </div>
          </div>

          {/* Right Side: Content */}
          <div className="col-lg-6 text-white ps-lg-5">
            <h1 className="display-4 fw-bold mb-4 hero-title">
              Make Your Travel <br /> Business Run smoother
            </h1>
            
            <div className="d-flex gap-5 mt-4">
              <div className="stat-item">
                <h2 className="fw-bold mb-0">2x</h2>
                <p className="small opacity-75">Business Growth</p>
              </div>
              <div className="stat-item">
                <h2 className="fw-bold mb-0">63%</h2>
                <p className="small opacity-75">More Customers Follow ups</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;