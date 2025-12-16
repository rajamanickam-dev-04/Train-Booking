import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { QrCode, Download, Share2 } from "lucide-react";
import "./TicketDetails.css";

const TicketDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const booking = location.state?.booking;

  useEffect(() => {
    if (!booking) {
      navigate("/");
    }
  }, [booking, navigate]);

  if (!booking) return null;

  return (
    <div className="ticket-page container">
      <h1>Your Ticket</h1>
      <div className="ticket-container card">
        <div className="ticket-header">
          <div className="ticket-logo">
            <span>TicketXpress</span>
            <span className="class-badge">{booking.travelClass}</span>
          </div>
          <div className="booking-ref">
            <small>Booking Ref</small>
            <h3>#{booking.bookingId}</h3>
          </div>
        </div>

        <div className="ticket-body">
          <div className="passenger-info">
            <div className="info-group">
              <label>Passenger</label>
              <strong>{booking.passengerName}</strong>
            </div>
            <div className="info-group">
              <label>Date</label>
              <strong>{booking.date}</strong>
            </div>
            <div className="info-group">
              <label>Passengers</label>
              <strong>{booking.passengers}</strong>
            </div>
          </div>

          <div className="journey-timeline">
            <div className="timeline-point">
              <div className="time">{booking.train.departureTime}</div>
              <div className="city">{booking.train.source}</div>
            </div>
            <div className="timeline-line">
              <div className="duration">{booking.train.duration}</div>
              <div className="line-visualization">-----------------</div>
              <div className="train-name">{booking.train.name}</div>
            </div>
            <div className="timeline-point text-right">
              <div className="time">{booking.train.arrivalTime}</div>
              <div className="city">{booking.train.destination}</div>
            </div>
          </div>
        </div>

        <div className="ticket-footer">
          <div className="qr-section">
            <QrCode size={64} />
            <span>Scan at gate</span>
          </div>
          <div className="ticket-price">
            <small>Total Paid</small>
            <h2>₹{booking.totalPrice}</h2>
          </div>
        </div>
      </div>

      <div className="ticket-actions">
        <button className="btn btn-primary" onClick={() => window.print()}>
          <Download size={18} style={{ marginRight: "8px" }} /> Download Ticket
        </button>
        <button className="btn btn-outline">
          <Share2 size={18} style={{ marginRight: "8px" }} /> Share
        </button>
      </div>
    </div>
  );
};

export default TicketDetails;
