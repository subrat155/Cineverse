import React from 'react';
import { useNavigate } from 'react-router-dom';

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();

  const handleMovieClick = () => {
    navigate(`/movie/${movie.id}`);
  };

  return (
    <div className="movie-card" onClick={handleMovieClick}>
      <div className="movie-image">
        <img src={movie.image} alt={movie.title} />
        <div className="movie-rating">
          <span className="imdb-label">IMDb</span>
          <span className="rating">{movie.rating}</span>
        </div>
      </div>
      <div className="movie-info">
        <h3 className="movie-title">{movie.title}</h3>
        <p className="movie-description">{movie.description}</p>
        <div className="movie-meta">
          <span className="genre">{movie.genre}</span>
          <span className="duration">{movie.duration}</span>
          
        </div>
      </div>
    </div>
  );
};

export default MovieCard;