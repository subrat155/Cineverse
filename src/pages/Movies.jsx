import React from "react";
import { useNavigate } from "react-router-dom";


const Movies = () => {
  const navigate = useNavigate();

  const movies = [
    {
      id: 1,
      title: "Kantara: A Legend Chapter 1",
      image: "/mov1.png",
      description: "Experience the epic folklore thriller.",
    },
    {
      id: 2,
      title: "De De Pyaar De 2",
      image: "/mov2.png",
      description: "Romantic comedy sequel full of laughs.",
    },
    {
      id: 3,
      title: "Jolly LLB 3",
      image: "/mov3.png",
      description: "Courtroom comedy-drama with a twist.",
    },
    {
      id: 4,
      title: "Mahayoddha Rama 3D",
      image: "/mov4.png",
      description: "Epic 3D animated action adventure and thrill.",
    },
  ];

  const handleViewDetails = (id) => {
    navigate(`/movie/${id}`);
  };

  return (
    <div className="movies-page">
      <h2 className="movies-heading">Now Showing</h2>
      <div className="movies-grid">
        {movies.map((movie) => (
          <div className="movie-card" key={movie.id}>
            <img src={movie.image} alt={movie.title} className="movie-poster" />
            <div className="movie-info">
              <h3>{movie.title}</h3>
              <p>{movie.description}</p>
              <button
                className="view-details-btn"
                onClick={() => handleViewDetails(movie.id)}
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Movies;
