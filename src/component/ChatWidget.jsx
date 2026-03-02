import React, { useState } from 'react';
// import './ChatWidget.css';

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleChat = () => setIsOpen(!isOpen);

  return (
    <div className="chat-widget-wrapper">
      {/* 1. Chat Popup Window */}
      {isOpen && (
        <div className="chat-popup">
          <div className="chat-header">
            <button className="close-btn" onClick={toggleChat}>×</button>
            <h3>Get Started</h3>
            <p>Please provide your details to start chatting</p>
          </div>

          <form className="chat-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <label>Full Name *</label>
              <input type="text" placeholder="Enter your full name" required />
            </div>
            
            <div className="form-group">
              <label>Email Address *</label>
              <input type="email" placeholder="Enter your email" required />
            </div>

            <div className="form-group">
              <label>Phone Number *</label>
              <input type="tel" placeholder="Enter your phone number" required />
            </div>

            <div className="form-group">
              <label>Country *</label>
              <select required>
                <option value="">Select Country</option>
                <option value="in">India</option>
                <option value="us">USA</option>
                <option value="uk">UK</option>
              </select>
            </div>

            <button type="submit" className="start-chat-btn">Start Chat</button>
          </form>
        </div>
      )}

      {/* 2. Floating Action Button */}
      <div className={`chat-bubble ${isOpen ? 'active' : ''}`} onClick={toggleChat}>
        <svg viewBox="0 0 24 24" width="30" height="30" fill="white">
          <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H5.2L4 17.2V4h16v12zM7 9h10v2H7zm0-3h10v2H7zm0 6h7v2H7z"/>
        </svg>
      </div>
    </div>
  );
};

export default ChatWidget;