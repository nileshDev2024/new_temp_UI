import React from "react";

const DashboardHeroSection = () => {
  return (
    <section className="dh-section">
      <div className="container dh-inner">
        {/* Heading using Bootstrap spacing and text alignment */}
        <div className="row justify-content-center text-center mb-5">
          <div className="col-lg-10 col-xl-8">
            <h1 className="dh-title">
              Track the progress of your
              <br className="d-none d-md-block" />
              business and customers journey
              <br className="d-none d-md-block" />
              in the dashboard.
            </h1>
            <p className="dh-subtitle mx-auto">
              See every enquiry, follow‑up and outcome in one modern view so your
              team can move faster with better context.
            </p>
          </div>
        </div>

        {/* Media Wrap using Bootstrap Grid */}
        <div className="row justify-content-center mb-5">
          <div className="col-12 col-lg-10">
            <div className="dh-media-card">
              <video
                className="dh-media-video w-100"
                src="https://vughy.com/images/create%20account%20and%20add%20enquiry.mp4"
                poster="https://vughy.com/images/new%20dash.jpg"
                controls
                preload="metadata"
                playsInline
              />
            </div>
          </div>
        </div>

        {/* Metrics using Bootstrap row/cols */}
        <div className="row justify-content-center text-center mt-4 dh-metrics-row">
          <div className="col-sm-4 col-md-3 mb-4 mb-sm-0">
            <div className="dh-metric">
              <div className="dh-metric-value">1k</div>
              <div className="dh-metric-label">New customers signed up</div>
            </div>
          </div>
          <div className="col-sm-4 col-md-3 mb-4 mb-sm-0 border-sm-start border-sm-end dh-border-light">
            <div className="dh-metric">
              <div className="dh-metric-value">76%</div>
              <div className="dh-metric-label">
                Our customers saw clear business improvements
              </div>
            </div>
          </div>
          <div className="col-sm-4 col-md-3">
            <div className="dh-metric">
              <div className="dh-metric-value">4.93</div>
              <div className="dh-metric-label">Average customer rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DashboardHeroSection;