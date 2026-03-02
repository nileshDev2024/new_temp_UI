import React from "react";
// import 'bootstrap/dist/css/bootstrap.min.css';

const CtaStartSection = () => {
  return (
    <section className="cta-section py-5 py-md-5">
      <div className="container">
        <div className="cta-card p-4 p-md-5 text-center shadow-lg border-0 rounded-5">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <h2 className="display-4 fw-bold text-white mb-3 tracking-tight">
                Starting with <span className="text-vughy-accent">Vughy</span> is easy, fast.
              </h2>
              <p className="lead text-white-50 mb-4">
                It only takes a few clicks to get started
              </p>

              <div className="mb-4">
                <a 
                  href="contact.html" 
                  className="btn btn-vughy btn-lg px-5 py-3 fw-semibold shadow"
                  aria-label="Get started now"
                >
                  Get started Now
                </a>
              </div>

              <div className="d-flex align-items-center justify-content-center text-white-50">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" className="me-2 text-info" viewBox="0 0 16 16">
                  <path d="M12.736 3.97a.733.733 0 0 1 1.047 0c.286.289.29.756.01 1.05L7.88 12.01a.733.733 0 0 1-1.065.02L3.217 8.384a.757.757 0 0 1 0-1.06.733.733 0 0 1 1.047 0l3.052 3.093 5.4-6.425a.247.247 0 0 1 .02-.022Z"/>
                </svg>
                <span className="small">Free for 14 days, no credit card required.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaStartSection;