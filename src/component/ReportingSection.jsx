import React from "react";
import enquiry_report_img from "../assets/enquiryreport.png"; // Comment out if image not available locally

const ReportingSection = () => {
  return (
    <section className="rp-section">
      {/* Bootstrap container to center content with increased max-width */}
      <div className="container rp-inner">
        <header className="rp-heading text-center mb-5">
          <h2 className="rp-title">Get Very Clear Reporting</h2>
          <p className="rp-title-sub">of your business</p>
        </header>

        {/* Naya fluid wrapper for the entire grid panel to style it like Picture3 */}
        <div className="container-fluid rp-grid-panel px-4 py-4 rounded-xl">
          <div className="row rp-grid justify-content-center g-4 mx-0">
            
            {/* Left Card - "Reporting" */}
            <div className="col-12 col-md-6 col-lg-5 d-flex">
              <article className="rp-card w-100 h-100 d-flex flex-column">
                <div className="rp-card-media-wrapper flex-grow-1"> {/* Image section flexes to fill space */}
                  <img
                    src="https://vughy.com/images/Picture3.png" // Citations:
                    alt="Reporting views screenshot"
                    className="rp-card-image"
                  />
                </div>
                <div className="rp-card-body mt-auto"> {/* Text section pushed to bottom */}
                  <h3 className="rp-card-title">Reporting</h3>
                  <p className="rp-card-text">
                    Get perfect reporting at all stages of your customer journey so
                    you stay ahead of what&apos;s happening in your company.
                  </p>
                </div>
              </article>
            </div>

            {/* Right Card - "Micro Filtering" */}
            <div className="col-12 col-md-6 col-lg-5 d-flex">
              <article className="rp-card w-100 h-100 d-flex flex-column">
                <div className="rp-card-media-wrapper flex-grow-1"> {/* Image section flexes to fill space */}
                  {/* Using same online image as provided for demonstration */}
                  <img
                    src={enquiry_report_img} // Replace with local image: src={enquiry_report_img}
                    alt="Micro filtering report screenshot"
                    className="rp-card-image"
                  />
                </div>
                <div className="rp-card-body mt-auto"> {/* Text section pushed to bottom */}
                  <h3 className="rp-card-title">Micro Filtering</h3>
                  <p className="rp-card-text">
                    Get micro filtering to find out about customers and how
                    enquiries are going through each stage of your process.
                  </p>
                </div>
              </article>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default ReportingSection;