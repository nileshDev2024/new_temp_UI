import React from "react";

const FaqSection = () => {
  const faqs = [
    {
      id: 1,
      q: "Getting started with Martex",
      a: "Etiam amet mauris suscipit in odio integer congue metus et vitae arcu mollis blandit ultrice ligula egestas magna suscipit lectus.",
    },
    {
      id: 2,
      q: "What’s inside the package?",
      a: "An enim nullam tempor sapien gravida donec ipsum and enim porta justo integer at velna vitae auctor integer congue undo magna.",
    },
    {
      id: 3,
      q: "How do I choose a plan?",
      list: [
        "Fringilla risus, luctus mauris orci auctor purus ligula.",
        "Nemo ipsam egestas volute undo turpis purus lipsum primis aliquam.",
      ],
    },
    {
      id: 4,
      q: "How does Martex handle my privacy?",
      a: "Quaerat sodales sapien euismod blandit purus a purus ipsum primis in cubilia laoreet augue luctus dolor luctus.",
    },
    {
      id: 5,
      q: "I have an issue with my account",
      a: "Cubilia laoreet augue egestas and luctus donec curabite diam vitae dapibus libero. Quisque gravida donec neque blandit justo.",
    },
    {
      id: 6,
      q: "Can I cancel at anytime?",
      a: "An enim nullam tempor sapien gravida donec ipsum and enim porta justo integer at velna vitae auctor integer congue.",
    },
  ];

  return (
    <section className="fq-section">
      <div className="container fq-inner">
        <header className="fq-header text-center mb-5">
          <h2 className="fq-title">Questions & Answers</h2>
          <p className="fq-subtitle mx-auto">
            Find answers to common questions about our platform and services.
          </p>
        </header>

        {/* Bootstrap Grid Row */}
        <div className="row g-4 g-lg-5">
          {faqs.map((faq) => (
            <div className="col-12 col-md-6" key={faq.id}>
              <article className="fq-item">
                <div className="d-flex align-items-baseline gap-2 mb-2">
                  <span className="fq-number">{faq.id}.</span>
                  <h3 className="fq-q">{faq.q}</h3>
                </div>
                {faq.a && <p className="fq-a ps-4">{faq.a}</p>}
                {faq.list && (
                  <ul className="fq-list ps-4">
                    {faq.list.map((li, i) => (
                      <li key={i}>{li}</li>
                    ))}
                  </ul>
                )}
              </article>
            </div>
          ))}
        </div>

        {/* Bottom CTA Chip */}
        <div className="row mt-5">
          <div className="col-12 text-center">
            <div className="fq-chip d-inline-flex align-items-center px-4 py-2">
              <span>Have any questions?</span>
              <a className="fq-link ms-2" href="#contact">
                Get in Touch
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;