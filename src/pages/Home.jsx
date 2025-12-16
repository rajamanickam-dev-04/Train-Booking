import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
// Note: We need to move the generated image to src/assets and import it
// For now, I'll assume we place it in public or similar, or I'll fix the import later.
// Using a placeholder style if image not available immediately.

const Home = () => {
    return (
        <div className="home">
            <div className="hero">
                <div className="hero-content animate-fade-in">
                    <h1>Experience the Future of Travel</h1>
                    <p>Fast, Comfortable, and Eco-friendly journeys across the country.</p>
                    <div className="hero-actions">
                        <Link to="/trains" className="btn btn-primary btn-lg">Book Now</Link>
                        <Link to="/help" className="btn btn-outline btn-lg text-white">Learn More</Link>
                    </div>
                </div>
            </div>

            <div className="features container">
                <div className="feature-card">
                    <h3>Fast Booking</h3>
                    <p>Book your tickets in seconds with our streamlined interface.</p>
                </div>
                <div className="feature-card">
                    <h3>Best Prices</h3>
                    <p>Get the most competitive rates for all destinations.</p>
                </div>
                <div className="feature-card">
                    <h3>24/7 Support</h3>
                    <p>Our team is alway available to assist you with your journey.</p>
                </div>
            </div>
        </div>
    );
};

export default Home;
