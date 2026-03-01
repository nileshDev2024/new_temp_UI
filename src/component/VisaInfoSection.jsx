import React from "react";

const VisaInfoSection = () => {
  return (
    <section className="vi-section">
      <div className="container vi-inner">
        {/* Header Section */}
        <header className="vi-header text-center mb-5">
          <div className="row justify-content-center">
            <div className="col-lg-10 col-xl-9">
              <h2 className="vi-title">
                Get all countries visa information and process without any extra effort
              </h2>
              <p className="vi-subtitle mx-auto">
                Clear steps, quick guidance, and a modern layout that keeps everything easy to scan.
              </p>
            </div>
          </div>
        </header>

        <div className="row vi-grid align-items-center gy-5">
          {/* Left: feature list (col-lg-6 for desktop) */}
          <div className="col-lg-6 vi-content">
            
            {/* Feature 1 */}
            <div className="vi-feature d-flex align-items-start mb-4">
              <div className="vi-icon flex-shrink-0 me-3">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                  <path d="M4 7h16M4 12h10M4 17h7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>
              <div>
                <h3 className="vi-feature-title">Visiting Visa</h3>
                <p className="vi-feature-text">
                  Clear requirements and timelines so you can plan your travel with confidence.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="vi-feature d-flex align-items-start mb-4">
              <div className="vi-icon flex-shrink-0 me-3">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                  <path d="M3 7l9-4 9 4v6c0 5-4 7-9 9-5-2-9-4-9-9V7z" stroke="currentColor" strokeWidth="2" />
                </svg>
              </div>
              <div>
                <h3 className="vi-feature-title">Business Visa</h3>
                <p className="vi-feature-text">
                  Streamlined documentation and processing for meetings, events, and work travel.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="vi-feature d-flex align-items-start">
              <div className="vi-icon flex-shrink-0 me-3">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                  <path d="M4 6h16M4 12h16M4 18h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>
              <div>
                <h3 className="vi-feature-title">Tourist Visa</h3>
                <p className="vi-feature-text">
                  Quick overview of fees, validity and stay duration for popular destinations.
                </p>
              </div>
            </div>
          </div>

          {/* Right: image card (col-lg-6 for desktop) */}
          <div className="col-lg-6 vi-media d-flex justify-content-center justify-content-lg-end">
            <div className="vi-card w-100">
              <img
                className="vi-img img-fluid"
                src="https://vughy.com/images/Picture10.png"
                alt="Visa pricing and packages preview"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default VisaInfoSection;