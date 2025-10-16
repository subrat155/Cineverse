import React, { useState, useEffect } from 'react';


const Carousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      id: 1,
      image: '/mov1.png',
      title: 'Kantara: A Legend Chapter 1',
      description: 'Experience the epic folklore thriller'
    },
    {
      id: 2,
      image: '/mov2.png',
      title: 'De De Pyaar De 2',
      description: 'Romantic comedy sequel'
    },
    {
      id: 3,
      image: '/mov3.png',
      title: 'Jolly LLB 3',
      description: 'Courtroom comedy drama'
    },
    {
      id: 4,
      image: '/mov4.png',
      title: 'Mahayoddha Rama 3D',
      description: 'Epic 3D action film'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const handleBookNow = (movieId) => {
    alert(`Booking movie ID: ${movieId}`);
  };

  return (
    <div className="carousel">
      <div className="carousel-container">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`carousel-slide ${index === currentSlide ? 'active' : ''}`}
          >
            <img src={slide.image} alt={slide.title} />
            <div className="carousel-content">
              <h2>{slide.title}</h2>
              <p>{slide.description}</p>
              <button 
                className="book-now-btn"
                onClick={() => handleBookNow(slide.id)}
              >
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="carousel-dots">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`dot ${index === currentSlide ? 'active' : ''}`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default Carousel;