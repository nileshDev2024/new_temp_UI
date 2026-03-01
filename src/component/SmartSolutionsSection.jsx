import React from "react";

const SmartSolutionsSection = () => {
  const features = [
    { icon: "📉", title: "Customer Follow‑up", text: "Never miss a touchpoint with clear follow‑up tracking." },
    { icon: "💡", title: "User Experience", text: "Delight users with a fast and focused interface." },
    { icon: "📈", title: "Create Templates", text: "Standardize responses and workflows in seconds." },
    { icon: "📋", title: "Micro Reporting", text: "See the metrics that matter in real time." }
  ];

  return (
    <section className="ss-section py-5">
      <div className="container py-5">
        {/* Header Block */}
        <div className="row justify-content-center text-center mb-5">
          <div className="col-lg-8">
            <p className="ss-eyebrow mb-2">ONE‑STOP SOLUTION</p>
            <h2 className="ss-title fw-bold mb-4">Smart solutions, <br/> real‑time results</h2>
            <p className="ss-lead mx-auto mb-4">
              Give your team a clear view of what matters: live customer follow‑ups, 
              engagement insights and actionable reporting.
            </p>
            <button className="btn ss-primary-btn mb-5">Get started now</button>
          </div>
        </div>

        {/* Feature Grid - Fixed 2 per row */}
        <div className="row g-4 justify-content-center">
          {features.map((f, i) => (
            <div key={i} className="col-md-6 col-lg-5">
              <div className="ss-card">
                <div className="ss-icon-container">
                  <div className="ss-blob"></div>
                  <span className="ss-icon-img">{f.icon}</span>
                </div>
                <h4 className="ss-card-title">{f.title}</h4>
                <p className="ss-card-text">{f.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SmartSolutionsSection;