import React, { useState } from 'react';

const SeatSelection = ({ movie, hall, date, time, onComplete, onBack }) => {
  const [selectedSeats, setSelectedSeats] = useState([]);
  const seatPrice = 250;

  const rows = ['A', 'B', 'C', 'D', 'E', 'F'];
  const seatsPerRow = 8;

  const toggleSeat = (seatId) => {
    setSelectedSeats(prev => {
      if (prev.includes(seatId)) {
        return prev.filter(id => id !== seatId);
      } else {
        return [...prev, seatId];
      }
    });
  };

  const handleContinue = () => {
    const totalPrice = selectedSeats.length * seatPrice;
    onComplete(selectedSeats, totalPrice);
  };

  return (
    <div className="seat-selection">
      <div className="container">
        <div className="selection-header">
          <button className="back-btn" onClick={onBack}>← Back</button>
          <h2>Select Your Seats</h2>
        </div>

        <div className="screen">SCREEN</div>

        <div className="seats-container">
          {rows.map(row => (
            <div key={row} className="seat-row">
              <span className="row-label">{row}</span>
              {Array.from({ length: seatsPerRow }, (_, index) => {
                const seatId = `${row}${index + 1}`;
                const isSelected = selectedSeats.includes(seatId);
                const isOccupied = Math.random() < 0.2;

                return (
                  <button
                    key={seatId}
                    className={`seat ${isSelected ? 'selected' : ''} ${isOccupied ? 'occupied' : ''}`}
                    onClick={() => !isOccupied && toggleSeat(seatId)}
                    disabled={isOccupied}
                  >
                    {index + 1}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        <div className="seat-legend">
          <div className="legend-item">
            <div className="seat available"></div>
            <span>Available</span>
          </div>
          <div className="legend-item">
            <div className="seat selected"></div>
            <span>Selected</span>
          </div>
          <div className="legend-item">
            <div className="seat occupied"></div>
            <span>Occupied</span>
          </div>
        </div>

        <div className="booking-summary">
          <h3>Booking Summary</h3>
          <div className="summary-details">
            <p><strong>Movie:</strong> {movie.title}</p>
            <p><strong>Hall:</strong> {hall.name}</p>
            <p><strong>Date & Time:</strong> {date}, {time}</p>
            <p><strong>Seats:</strong> {selectedSeats.join(', ') || 'None selected'}</p>
            <p><strong>Total:</strong> ₹{selectedSeats.length * seatPrice}</p>
          </div>
          <button 
            className="btn-primary"
            onClick={handleContinue}
            disabled={selectedSeats.length === 0}
          >
            Continue to Payment
          </button>
        </div>
      </div>
    </div>
  );
};

export default SeatSelection;