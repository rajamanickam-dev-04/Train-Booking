import React from "react";
import { Link } from "react-router-dom";
import { Clock, ArrowRight } from "lucide-react";
import "./TrainCard.css";

const TrainCard = ({ train }) => {
  return (
    <div className="train-card card animate-fade-in">
      <div className="train-header">
        <div>
          <h4>{train.name}</h4>
          <span className="train-type">{train.type}</span>
        </div>
        <div className="train-price">₹{train.price}</div>
      </div>

      <div className="train-route">
        <div className="route-point">
          <span className="time">{train.departureTime}</span>
          <span className="city">{train.source}</span>
        </div>
        <div className="route-arrow">
          <span className="duration">{train.duration}</span>
          <div className="line"></div>
          <ArrowRight size={16} />
        </div>
        <div className="route-point">
          <span className="time">{train.arrivalTime}</span>
          <span className="city">{train.destination}</span>
        </div>
      </div>

      <div className="train-actions">
        <Link to={`/book/${train.id}`} className="btn btn-primary full-width">
          Book Now
        </Link>
      </div>
    </div>
  );
};

export default TrainCard;
