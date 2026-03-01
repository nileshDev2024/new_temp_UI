import React from "react";
import followup_image from "../assets/followup_img.png";

const FollowUpSection = () => {
  return (
    <section className="fu-section py-5 py-lg-10">
      <div className="container py-4">
        <div className="row align-items-center g-5">
          
          {/* Left Side: Media (Image Height Increased) */}
          <div className="col-lg-6 order-2 order-lg-1">
            <div className="fu-media-wrapper shadow-lg">
              <img
                className="img-fluid w-100 fu-large-image"
                src={followup_image}
                alt="Follow up dashboard"
              />
            </div>
          </div>

          {/* Right Side: Text Content */}
          <div className="col-lg-5 order-1 order-lg-2">
            <div className="fu-text-content ps-lg-4 text-white">
              <p className="fu-eyebrow mb-3">Tracking Dashboard</p>
              <h2 className="display-5 fw-bold mb-4 fu-title-main">
                Yesterday Follow Up <span className="fu-amp">&amp;</span> Today Follow Up
              </h2>
              <p className="lead-text mb-4 opacity-75">
                Stay on top of every enquiry with a simple, focused view. See who you
                need to call today, who you missed yesterday, and which leads are
                waiting for a follow up.
              </p>

              <h3 className="h5 fw-semibold mb-3 text-light">Enhance Your Customer Tracking</h3>

              <ul className="list-unstyled fu-list-material mb-5">
                <li className="mb-3 d-flex align-items-start">
                  <span className="me-2 mt-1">✓</span>
                  <span>Keep every customer interaction visible in one clean dashboard.</span>
                </li>
                <li className="mb-3 d-flex align-items-start">
                  <span className="me-2 mt-1">✓</span>
                  <span>Spot missed follow ups quickly so no important lead is ignored.</span>
                </li>
                <li className="mb-3 d-flex align-items-start">
                  <span className="me-2 mt-1">✓</span>
                  <span>Prioritize calls based on days pending and pool status.</span>
                </li>
              </ul>

              {/* <div className="fu-actions d-grid d-sm-flex gap-3">
                <button className="btn btn-outline-light rounded-pill px-5 py-2 fw-medium">
                  Book Demo
                </button>
              </div> */}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default FollowUpSection;