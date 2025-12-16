import React from 'react';
import { Mail, Phone, MessageCircle, HelpCircle } from 'lucide-react';
import './Help.css';

const Help = () => {
    return (
        <div className="help-page container">
            <div className="help-header">
                <h1>How can we help you?</h1>
                <p>Search our knowledge base or contact support.</p>
            </div>

            <div className="faq-section">
                <h2>Frequently Asked Questions</h2>
                <div className="faq-grid">
                    <div className="faq-card card">
                        <HelpCircle className="faq-icon" />
                        <h3>How do I book a ticket?</h3>
                        <p>Simply search for your destination, select a train, and proceed with passenger details.</p>
                    </div>
                    <div className="faq-card card">
                        <HelpCircle className="faq-icon" />
                        <h3>Can I cancel my booking?</h3>
                        <p>Yes, you can cancel up to 24 hours before departure for a full refund.</p>
                    </div>
                    <div className="faq-card card">
                        <HelpCircle className="faq-icon" />
                        <h3>Where is my ticket?</h3>
                        <p>Your ticket is displayed immediately after booking and also sent to your email.</p>
                    </div>
                </div>
            </div>

            <div className="contact-section">
                <h2>Contact Support</h2>
                <div className="contact-grid">
                    <div className="contact-item">
                        <Phone size={24} />
                        <span>+91 12345 67890</span>
                    </div>
                    <div className="contact-item">
                        <Mail size={24} />
                        <span>support@ticketxpress.com</span>
                    </div>
                    <div className="contact-item">
                        <MessageCircle size={24} />
                        <span>Live Chat</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Help;
