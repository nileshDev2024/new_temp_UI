import React from "react";
import logoSrc from "../assets/vughylogo.svg";

const Footer = () => {
  return (
    <footer className="ft-light-main">
      <div className="container-fluid px-4 px-md-5">
        <div className="row g-4 g-lg-5">
          
          {/* Brand & Social Section */}
          <div className="col-lg-4 col-md-12 mb-4 mb-lg-0">
            <div className="pe-lg-5">
              <img src={logoSrc} alt="Vughy" className="ft-logo-dark mb-4" />
              <p className="ft-text-muted mb-4">
                Empowering businesses with seamless financial tracking, custom domain management, and real-time history insights.
              </p>
              <div className="d-flex gap-2">
                <SocialLink label="Facebook" path="M13 3h4v3h-3c-1 0-1 .5-1 1v2h4l-1 3h-3v9h-3v-9H8V9h2V7c0-2 1.3-4 3-4z" />
                <SocialLink label="Twitter" path="M22 5.8c-.7.3-1.4.5-2.2.6.8-.5 1.4-1.2 1.7-2.1-.8.5-1.6.8-2.5 1C18 4.6 17 4 15.8 4c-2 0-3.6 1.7-3.6 3.6 0 .3 0 .6.1.9-3-.1-5.7-1.6-7.5-3.9-.3.6-.5 1.2-.5 1.9 0 1.3.7 2.5 1.7 3.2-.6 0-1.2-.2-1.7-.5v.1c0 1.8 1.3 3.3 3 3.6-.3.1-.7.1-1 .1-.2 0-.5 0-.7-.1.5 1.6 2 2.8 3.7 2.8-1.4 1.1-3.2 1.7-5 1.7H3c1.8 1.1 3.9 1.7 6.1 1.7 7.3 0 11.3-6.1 11.3-11.3v-.5c.7-.5 1.3-1.2 1.6-1.9z" />
                <SocialLink label="LinkedIn" path="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a2.7 2.7 0 0 0-2.7-2.7c-1.2 0-1.8.7-2.1 1.2v-1h-3.3v7.8h3.3v-4.2c0-.2 0-.5.1-.7.1-.4.5-.8 1-.8.7 0 1 .5 1 1.3v4.4h3.3M6.7 7.9c-1.1 0-2.1.9-2.1 2s.9 2.1 2.1 2.1c1.1 0 2.1-.9 2.1-2.1s-1-2-2.1-2z" />
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="col-6 col-sm-4 col-lg-2">
            <h6 className="ft-label">Company</h6>
            <ul className="list-unstyled ft-nav-links">
              <li><a href="#about">About Us</a></li>
              <li><a href="#careers">Careers</a></li>
              <li><a href="#blog">Our Blog</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="col-6 col-sm-4 col-lg-2">
            <h6 className="ft-label">Product</h6>
            <ul className="list-unstyled ft-nav-links">
              <li><a href="#features">Features</a></li>
              <li><a href="#pricing">Pricing</a></li>
              <li><a href="#api">API Docs</a></li>
              <li><a href="#guides">Guides</a></li>
            </ul>
          </div>

          {/* Newsletter / Legal Section */}
          <div className="col-sm-4 col-lg-4">
            <h6 className="ft-label">Stay Connected</h6>
            <p className="small text-muted mb-3">Join our newsletter for the latest fintech tips.</p>
            <div className="input-group mb-3 ft-input-group">
              <input type="email" className="form-control" placeholder="your@email.com" />
              <button className="btn btn-dark" type="button">Subscribe</button>
            </div>
            <div className="mt-4 pt-2">
              <p className="small mb-1"><strong>Support:</strong></p>
              <a href="mailto:hello@vughy.com" className="text-decoration-none text-primary fw-bold">hello@vughy.com</a>
            </div>
          </div>

        </div>

        {/* Divider */}
        <hr className="my-5 ft-divider" />

        {/* Bottom Bar */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center py-3">
          <p className="small text-muted mb-2 mb-md-0">
            © 2026 Vughy. Built for better workflows.
          </p>
          <div className="small fw-medium">
            Developed with <span className="text-danger">❤</span> by M Nazim
          </div>
        </div>
      </div>
    </footer>
  );
};

const SocialLink = ({ path, label }) => (
  <a href="#" className="ft-social-circle" aria-label={label}>
    <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d={path}/></svg>
  </a>
);

export default Footer;