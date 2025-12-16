import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-section">
          <h3>TicketXpress</h3>
          <p>Your journey begins with us. Safe, fast, and comfortable.</p>
        </div>
        <div className="footer-links">
          <div>
            <h4>Quick Links</h4>
            <a href="/">Home</a>
            <a href="/trains">Trains</a>
            <a href="/help">Contact</a>
          </div>
          <div>
            <h4>Legal</h4>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2025 TicketXpress. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
