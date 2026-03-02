import React from "react";
// Ensure bootstrap is imported globally:
// import 'bootstrap/dist/css/bootstrap.min.css';

const AddTemplateSection = () => {
  const steps = [
    {
      number: 1,
      title: "Add Name",
      text:
        "Adding a template name is the first step to create WhatsApp templates. Use it to send customized messages for follow‑ups or greetings.",
      image: "https://vughy.com/images/picture%20new8.jpg",
    },
    {
      number: 2,
      title: "Add Description",
      text:
        "Add the content of your template along with tags. Tags replace the customer's name and other attributes automatically.",
      image: "https://vughy.com/images/picture%20new8.jpg",
    },
    {
      number: 3,
      title: "Select Tags",
      text:
        "Choose the tags once and reuse them for thousands of customers. Personalise every message just by clicking send.",
      image: "https://vughy.com/images/picture%20new8.jpg",
    },
  ];

  return (
    <section className="at-section py-5">
      <div className="container py-lg-5">
        {/* Header */}
        <div className="row justify-content-center text-center mb-5">
          <div className="col-lg-8">
            <p className="at-eyebrow mb-2">HOW IT WORKS</p>
            <h2 className="at-title fw-bold mb-4">
              Create WhatsApp templates <br className="d-none d-md-block" />
              in three steps
            </h2>
          </div>
        </div>

        {/* Steps */}
        <div className="mt-4">
          {steps.map((step, index) => (
            <div
              key={index}
              className="row align-items-stretch g-4 mb-4 pb-lg-4"
            >
              {/* Left: content */}
              <div className="col-md-6 d-flex">
                <div className="at-pane card border-0 rounded-4 p-3 p-lg-4 flex-fill">
                  <div className="at-step-content d-flex">
                    <div className="at-marker-area me-4">
                      <div className="at-number shadow">{step.number}</div>
                      {index !== steps.length - 1 && (
                        <div className="at-line"></div>
                      )}
                    </div>
                    <div className="at-text-block">
                      <h3 className="at-step-title fw-bold mb-3">
                        {step.title}
                      </h3>
                      <p className="at-step-text">{step.text}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: image */}
              <div className="col-md-6 d-flex">
                <div className="at-img-wrapper card border-0 rounded-4 p-2 shadow-lg flex-fill">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="at-img rounded-4"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AddTemplateSection;