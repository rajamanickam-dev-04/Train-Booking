import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import trainsData from "../data/trains.json";
import { Calendar, User, CreditCard } from "lucide-react";
import "./BookTrain.css";

const BookTrain = () => {
  const { trainId } = useParams();
  const navigate = useNavigate();
  const train = trainsData.find((t) => t.id === parseInt(trainId));

  const [formData, setFormData] = useState({
    passengerName: "",
    email: "",
    date: new Date().toISOString().split("T")[0],
    passengers: 1,
    travelClass: "Economy",
  });

  if (!train) {
    return <div className="container center-message">Train not found</div>;
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate booking process
    const bookingId = Math.floor(Math.random() * 1000000);
    const bookingDetails = {
      ...formData,
      train,
      bookingId,
      totalPrice:
        train.price *
        formData.passengers *
        (formData.travelClass === "Business" ? 1.5 : 1),
    };

    navigate("/confirmation", { state: { booking: bookingDetails } });
  };

  return (
    <div className="book-train container">
      <div className="booking-grid">
        <div className="train-summary card">
          <h2>journey Details</h2>
          <div className="summary-row">
            <span>Train</span>
            <b>{train.name}</b>
          </div>
          <div className="summary-row">
            <span>From</span>
            <b>{train.source}</b>
          </div>
          <div className="summary-row">
            <span>To</span>
            <b>{train.destination}</b>
          </div>
          <div className="summary-row">
            <span>Departs</span>
            <b>{train.departureTime}</b>
          </div>
          <div className="summary-row price-row">
            <span>Base Price</span>
            <b>₹{train.price}</b>
          </div>
        </div>

        <div className="booking-form-container card">
          <h1>Book Your Ticket</h1>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>
                <User size={18} /> Passenger Name
              </label>
              <input
                type="text"
                name="passengerName"
                required
                value={formData.passengerName}
                onChange={handleChange}
                placeholder="Enter Your Name"
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your Email"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>
                  <Calendar size={18} /> Date
                </label>
                <input
                  type="date"
                  name="date"
                  required
                  value={formData.date}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Passengers</label>
                <input
                  type="number"
                  name="passengers"
                  min="1"
                  max="10"
                  required
                  value={formData.passengers}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Class</label>
              <select
                name="travelClass"
                value={formData.travelClass}
                onChange={handleChange}
              >
                <option value="Economy">Economy</option>
                <option value="Business">Business (+50%)</option>
              </select>
            </div>

            <button
              type="submit"
              className="btn btn-primary full-width submit-btn"
            >
              Proceed to Pay ₹ 
              {train.price *
                formData.passengers *
                (formData.travelClass === "Business" ? 1.5 : 1)}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookTrain;
