import React, { useState } from 'react';
import TrainCard from '../components/TrainCard';
import trainsData from '../data/trains.json';
import { Search } from 'lucide-react';
import './AvailableTrains.css';

const AvailableTrains = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredTrains = trainsData.filter(train =>
        train.source.toLowerCase().includes(searchTerm.toLowerCase()) ||
        train.destination.toLowerCase().includes(searchTerm.toLowerCase()) ||
        train.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="available-trains container">
            <div className="page-header">
                <h1>Available Trains</h1>
                <div className="search-bar">
                    <Search className="search-icon" size={20} />
                    <input
                        type="text"
                        placeholder="Search by city or train name..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="trains-grid">
                {filteredTrains.length > 0 ? (
                    filteredTrains.map(train => (
                        <TrainCard key={train.id} train={train} />
                    ))
                ) : (
                    <div className="no-results">
                        <p>No trains found matching your search.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AvailableTrains;
