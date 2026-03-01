import React from "react";

const Features = () => {
  const data = [
    {
      title: "Cross-Platform",
      desc: "Seamlessly manage your travel business across any device.",
      img: "https://vughy.com/images/f_01.png",
    },
    {
      title: "Effortless Reporting",
      desc: "Generate clear, insightful reports with just a few clicks.",
      img: "https://vughy.com/images/f_05.png",
    },
    {
      title: "Engagement Analytics",
      desc: "Measure and optimize user engagement with real-time insights.",
      img: "https://vughy.com/images/f_02.png",
    },
  ];

  return (
    <section className="features-section py-5" aria-labelledby="features-heading">
      <div className="container py-lg-5">
        {/* Header Section */}
        <div className="text-center mb-5">
          <p className="sub-badge mb-2">Business Growth</p>
          <h2 id="features-heading" className="display-5 fw-bold text-dark mb-3">
            Build a customer‑centric <span className="d-lg-block">Travel Business</span>
          </h2>
        </div>

        {/* Features Grid using Bootstrap Row/Cols */}
        <div className="row g-4 justify-content-center">
          {data.map((item, index) => (
            <div className="col-md-6 col-lg-4" key={index}>
              <article className="h-100 feature-card-bootstrap p-4 p-lg-5">
                <div className="image-box-material mb-4" aria-hidden="true">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="img-fluid w-100"
                    loading="lazy"
                  />
                </div>
                <h3 className="h4 fw-bold text-dark mb-3">{item.title}</h3>
                <p className="text-secondary mb-0 lead-custom">{item.desc}</p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features