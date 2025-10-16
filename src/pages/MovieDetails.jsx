import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import SeatSelection from '../components/SeatSelection';

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedHall, setSelectedHall] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [currentStep, setCurrentStep] = useState('details');

  //  All movie data here (you can reuse from Movies.jsx)
  const movies = [
    {
      id: 1,
      title: 'Kantara: A Legend Chapter 1',
      image: '/mov1.png',
      description: 'Originally a Kannada film, this folklore-based thriller has been dubbed in Hindi and has become a significant hit.',
      rating: '8.5/10',
      genre: 'Thriller, Drama',
      duration: '2h 28m',
      releaseDate: '2024'
    },
    {
      id: 2,
      title: 'De De Pyaar De 2',
      image: '/mov2.png',
      description: 'The sequel to the 2019 romantic comedy starring Ajay Devgn, Rakul Preet Singh, and R. Madhavan.',
      rating: '7.2/10',
      genre: 'Romance, Comedy',
      duration: '2h 15m',
      releaseDate: 'Nov 14, 2025'
    },
    {
      id: 3,
      title: '120 Bahadur',
      image: '/mov3.png',
      description: 'An action-packed historical drama featuring Farhan Akhtar.',
      rating: '7.8/10',
      genre: 'Action, Historical',
      duration: '2h 35m',
      releaseDate: 'Nov 21, 2025'
    },
    {
      id: 4,
      title: 'Jolly LLB 3',
      image: '/mov4.png',
      description: 'The third installment of the popular courtroom comedy series starring Akshay Kumar.',
      rating: '7.9/10',
      genre: 'Comedy, Drama',
      duration: '2h 20m',
      releaseDate: 'Sep 19, 2025'
    },
    {
      id: 5,
      title: 'Mahayoddha Rama 3D',
      image: '/mov5.png',
      description: 'A 3D action film based on the Ramayana, featuring Kunal Kapoor.',
      rating: '8.1/10',
      genre: 'Action, Fantasy',
      duration: '2h 10m',
      releaseDate: 'Oct 17, 2025'
    },
    {
         
      id: 6,
      title: 'Thamma',
      image: '/mov6.png',
      description: 'A 3D action film based on the Ramayana, featuring Kunal Kapoor.',
      rating: '8.1/10',
      genre: 'Action, Fantasy',
      duration: '2h 10m',
      releaseDate: 'Oct 17, 2025'
    
    },
     {
         
      id: 7,
      title: 'Baddas Ravi',
      image: '/mov6.png',
      description: 'A 3D action film based on the Ramayana, featuring Kunal Kapoor.',
      rating: '8.1/10',
      genre: 'Action, Fantasy',
      duration: '2h 10m',
      releaseDate: 'Oct 17, 2025'
    
    },
  ];

  // ✅ Convert id to number and find the correct movie
  const movie = movies.find((m) => m.id === parseInt(id));

  if (!movie) {
    return (
      <div className="movie-details">
        <h2>Movie not found!</h2>
      </div>
    );
  }

  const handleHallSelect = (hall) => {
    setSelectedHall(hall);
    setCurrentStep('datetime');
  };

  const handleDateTimeSelect = (date, time) => {
    setSelectedDate(date);
    setSelectedTime(time);
    setCurrentStep('seats');
  };

  const handleSeatSelectionComplete = (selectedSeats, totalPrice) => {
    navigate('/payment', {
      state: {
        movie: movie.title,
        hall: selectedHall.name,
        date: selectedDate,
        time: selectedTime,
        seats: selectedSeats,
        totalPrice: totalPrice,
      },
    });
  };

  const halls = [
    { id: 1, name: 'PVR Cinemas', location: 'City Mall' },
    { id: 2, name: 'INOX', location: 'Downtown Plaza' },
    { id: 3, name: 'Cinepolis', location: 'Mega Mall' },
  ];

  const showtimes = ['10:00 AM', '1:30 PM', '4:45 PM', '8:00 PM', '10:30 PM'];
  const dates = ['Today', 'Tomorrow', 'Nov 25', 'Nov 26', 'Nov 27'];

  // ✅ The rest stays same
  if (currentStep === 'datetime') {
    return (
      <div className="movie-details">
        <div className="container">
          <div className="datetime-selection">
            <h2>Select Date & Time</h2>
            <div className="dates-grid">
              {dates.map((date, index) => (
                <button
                  key={index}
                  className={`date-btn ${selectedDate === date ? 'selected' : ''}`}
                  onClick={() => setSelectedDate(date)}
                >
                  {date}
                </button>
              ))}
            </div>
            <div className="times-grid">
              {showtimes.map((time, index) => (
                <button
                  key={index}
                  className={`time-btn ${selectedTime === time ? 'selected' : ''}`}
                  onClick={() => setSelectedTime(time)}
                >
                  {time}
                </button>
              ))}
            </div>
            <div className="selection-actions">
              <button className="btn-secondary" onClick={() => setCurrentStep('details')}>
                Back
              </button>
              <button
                className="btn-primary"
                onClick={() => setCurrentStep('seats')}
                disabled={!selectedDate || !selectedTime}
              >
                Continue to Seats
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (currentStep === 'seats') {
    return (
      <SeatSelection
        movie={movie}
        hall={selectedHall}
        date={selectedDate}
        time={selectedTime}
        onComplete={handleSeatSelectionComplete}
        onBack={() => setCurrentStep('datetime')}
      />
    );
  }

  return (
    <div className="movie-details">
      <div className="container">
        <div className="movie-header">
          <img src={movie.image} alt={movie.title} className="movie-poster" />
          <div className="movie-info">
            <h1>{movie.title}</h1>
            <div className="movie-meta">
              <span className="rating">{movie.rating}</span>
              <span>{movie.genre}</span>
              <span>{movie.duration}</span>
              <span>{movie.releaseDate}</span>
            </div>
            <p className="movie-description">{movie.description}</p>
          </div>
        </div>

        <div className="halls-section">
          <h3>Available Halls</h3>
          <div className="halls-grid">
            {halls.map((hall) => (
              <div key={hall.id} className="hall-card">
                <h4>{hall.name}</h4>
                <p>{hall.location}</p>
                <button className="btn-primary" onClick={() => handleHallSelect(hall)}>
                  Select Hall
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
