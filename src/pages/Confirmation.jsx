import React, { useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import './Confirmation.css';

const Confirmation = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const booking = location.state?.booking;

    useEffect(() => {
        if (!booking) {
            navigate('/');
        }
    }, [booking, navigate]);

    if (!booking) return null;

    return (
        <div className="confirmation container">
            <div className="confirmation-card card animate-fade-in">
                <div className="success-icon">
                    <CheckCircle size={80} color="#22c55e" />
                </div>
                <h1>Booking Confirmed!</h1>
                <p className="subtitle">Your train ticked has been successfully booked.</p>

                <div className="booking-id">
                    <span>Booking ID:</span>
                    <strong>#{booking.bookingId}</strong>
                </div>

                <div className="confirmation-actions">
                    <Link to="/ticket" state={{ booking }} className="btn btn-primary">
                        View Ticket
                    </Link>
                    <Link to="/" className="btn btn-outline">
                        Back to Home
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Confirmation;
