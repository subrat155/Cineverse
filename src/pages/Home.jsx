import React from "react";
import Carousel from "../components/Carousel";
import MovieCard from "../components/MovieCard";
import { filterData } from "../components/Filter";
import {movies} from "../components/MovieData"
import { useContext } from "react";
import { FilterDataContext } from "../utils/context";


const Home = () => {
  const{searchData, setSearchData }=useContext(FilterDataContext)

  const displayedMovies = searchData && searchData.length > 0 ? searchData : movies;

  const topRatedMovies = movies.slice(0, 4);
  const testimonials = [
    {
      id: 1,
      name: "Rahul Sharma",
      comment: "Amazing experience! Easy booking and great seat selection.",
      rating: "5/5",
    },
    {
      id: 2,
      name: "Priya Patel",
      comment: "Love the user interface and smooth payment process.",
      rating: "4.5/5",
    },
    {
      id: 3,
      name: "Amit Kumar",
      comment: "Best movie booking website I have ever used!",
      rating: "5/5",
    },
  ];

  return (
    <div  className="home">
      <Carousel />

      <section className="movies-section">
        <div id="/movie" className="container">
          <h2 className="section-title">Movies in Halls</h2>
          <div className="movies-grid">
            {displayedMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </div>
      </section>

      <section className="top-rated-section">
        <div className="container">
          <h2 className="section-title">Top Rated Movies Now</h2>
          <div className="movies-grid">
            {topRatedMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </div>
      </section>

      <section className="testimonials-section">
        <div className="container">
          <h2 className="section-title">What Our Customers Say</h2>
          <div className="testimonials-grid">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="testimonial-card">
                <div className="testimonial-content">
                  <p>"{testimonial.comment}"</p>
                  <div className="testimonial-author">
                    <h4>{testimonial.name}</h4>
                    <span className="rating">{testimonial.rating}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default  Home;
