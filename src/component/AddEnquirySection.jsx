import React from "react";
import addenquiry_image from "../assets/addenquiry.jpeg";

const AddEnquiryAndGroupSection = () => {
  return (
    // 'eg-section' kept for your custom background/padding
    <section className="eg-section">
      <div className="container eg-inner">
        
        {/* Section 1 – Text Left, Image Right */}
        <div className="row align-items-center mb-5 gx-5">
          <div className="col-lg-6 eg-col-text mb-4 mb-lg-0">
            <p className="eg-eyebrow">Feature</p>
            <h2 className="eg-title">Add Enquiry</h2>
            <p className="eg-lead">
              Create unlimited enquiries for your customers based on what they
              need – visa, forex, tour packages, flights, hotels and insurance.
            </p>
            <h3 className="eg-subtitle">Get more done in less time</h3>
            <ul className="eg-list">
              <li>
                Scalable growth: as your business grows, manage all inquiries
                effortlessly without worrying about capacity.
              </li>
              <li>
                Unlimited inquiries: handle an endless stream of customer
                enquiries without limitations.
              </li>
            </ul>
          </div>

          <div className="col-lg-6">
            <div className="eg-card">
              <img
                className="img-fluid eg-image"
                src={addenquiry_image}
                alt="Add enquiry form"
              />
            </div>
          </div>
        </div>

        {/* Section 2 – Image Left, Text Right */}
        {/* 'flex-column-reverse flex-lg-row' handles mobile stacking (text on top) */}
        <div className="row align-items-center flex-column-reverse flex-lg-row gx-5">
          <div className="col-lg-6">
            <div className="eg-card">
              <img
                className="img-fluid eg-image"
                src="https://vughy.com/images/Picture6.png"
                alt="View batch / group of customers"
              />
            </div>
          </div>

          <div className="col-lg-6 eg-col-text mb-4 mb-lg-0">
            <p className="eg-eyebrow">Easy Integration</p>
            <h2 className="eg-title">Create Group Of Customers</h2>
            <p className="eg-lead">
              Group customers as a batch so your team can track tour packages,
              follow ups and conversations in a single view.
            </p>
            <ul className="eg-list">
              <li>
                Organise customers into clear groups for campaigns and packages.
              </li>
              <li>
                See every member of a batch at a glance with key details always
                visible.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AddEnquiryAndGroupSection;