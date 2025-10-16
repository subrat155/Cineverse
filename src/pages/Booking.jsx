import React, { useEffect, useState } from 'react';

const Booking = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    // Load booked movies from localStorage
    const storedBookings = JSON.parse(localStorage.getItem('bookings')) || [];
    setBookings(storedBookings);
  }, []);

  return (
    <div className="bookings-page">
      <div className="container">
        <h2>Your Bookings</h2>

        {bookings.length === 0 ? (
          <p>No bookings yet. Book your favorite movie now!</p>
        ) : (
          <div className="bookings-grid">
            {bookings.map((booking, index) => (
              <div key={index} className="booking-card">
                <img
                  src={booking.image || '/mov1.png'} // fallback image
                  alt={booking.movie}
                  className="movie-poster"
                />
                <div className="booking-info">
                  <h3>{booking.movie}</h3>
                  <p><strong>Hall:</strong> {booking.hall}</p>
                  <p><strong>Date & Time:</strong> {booking.date}, {booking.time}</p>
                  <p><strong>Seats:</strong> {booking.seats.join(', ')}</p>
                  <p><strong>Price:</strong> ₹{booking.totalPrice}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Booking;
