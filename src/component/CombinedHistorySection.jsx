import React from "react";

const CombinedHistorySection = () => {
  const features = [
    {
      eyebrow: "History Insights",
      title: "Top Up",
      text: "Top up money into your wallet to use services like visa processing and more effortlessly.",
      img: "https://vughy.com/images/Picture12.png",
    },
    {
      eyebrow: "History Insights",
      title: "Passbook History",
      text: "Know where your money is spent with simple date filters and clean, readable tables.",
      img: "https://vughy.com/images/Picture15.png",
    },
    {
      eyebrow: "History Insights",
      title: "Payment History",
      text: "Keep a detailed record and monitor all incoming and outgoing financial transactions.",
      img: "https://vughy.com/images/Picture14.png",
    },
  ];

  return (
    <section className="ch-section">
      <div className="container ch-inner">
        <header className="text-center mb-5">
          <h2 className="ch-main-title">Wallet & History Insights</h2>
          <p className="ch-main-subtitle">Manage your finances and settings in one view.</p>
        </header>

        {/* Changed to col-lg-4 for 3 items in a row */}
        <div className="row g-4 justify-content-center">
          {features.map((item, index) => (
            <div className="col-12 col-md-6 col-lg-4 d-flex align-items-stretch" key={index}>
              <div className="ch-feature-card">
                <div className="ch-card-media">
                  <img 
                    src={item.img} 
                    alt={item.title} 
                    className="ch-img" 
                    loading="lazy" 
                  />
                </div>
                
                <div className="ch-card-content">
                  <span className="ch-eyebrow">{item.eyebrow}</span>
                  <h3 className="ch-title">{item.title}</h3>
                  <p className="ch-text">{item.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CombinedHistorySection;