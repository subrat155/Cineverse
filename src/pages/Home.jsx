import React from 'react';
import Carousel from '../components/Carousel';
import MovieCard from '../components/MovieCard';

const Home = () => {
  const movies = [
    {
      id: 1,
      image: '..public/mov1.png',
      title: 'Kantara: A Legend Chapter 1',
      description: 'Originally a Kannada film, this folklore-based thriller has been dubbed in Hindi and has become a significant hit.',
      rating: '8.5/10',
      genre: 'Thriller',
      image: "/mov1.png",
      duration: '2h 28m'
    },
    {
      id: 2,
      image: '/mov2.png',
      title: 'De De Pyaar De 2',
      description: 'The sequel to the 2019 romantic comedy, starring Ajay Devgn, Rakul Preet Singh, and R. Madhavan.',
      rating: '7.2/10',
      genre: 'Romance',
      duration: '2h 15m'
    },
    {
      id: 3,
      image: '/mov3.png',
      title: '120 Bahadur',
      description: 'An action-packed historical drama featuring Farhan Akhtar.',
      rating: '7.8/10',
      genre: 'Action',
      duration: '2h 35m'
    },
    {
      id: 4,
      image: '/mov4.png',
      title: 'Jolly LLB 3',
      description: 'The third installment in the popular courtroom comedy series.',
      rating: '7.9/10',
      genre: 'Comedy',
      duration: '2h 20m'
    },
    {
      id: 5,
      image: '/mov5.png',
      title: 'Mahayoddha Rama 3D',
      description: 'A 3D action film based on the Ramayana.',
      rating: '8.1/10',
      genre: 'Action',
      duration: '2h 10m'
    },
    {
      id: 6,
      image: '/mov6.png',
      title: 'Thamma',
      description: 'A family drama starring Ayushmann Khurrana and Rashmika Mandanna.',
      rating: '7.5/10',
      genre: 'Drama',
      duration: '2h 5m'
    },
    {
      id: 7,
      image: '/mov7.png',
      title: 'Badass Ravi Kumar',
      description: 'A musical spoof action film from The Xposé universe.',
      rating: '6.9/10',
      genre: 'Action',
      duration: '2h 15m'
    }
  ];

  const topRatedMovies = movies.slice(0, 4);
  const testimonials = [
    {
      id: 1,
      name: 'Rahul Sharma',
      comment: 'Amazing experience! Easy booking and great seat selection.',
      rating: '5/5'
    },
    {
      id: 2,
      name: 'Priya Patel',
      comment: 'Love the user interface and smooth payment process.',
      rating: '4.5/5'
    },
    {
      id: 3,
      name: 'Amit Kumar',
      comment: 'Best movie booking website I have ever used!',
      rating: '5/5'
    }
  ];

  return (
    <div className="home">
      <Carousel />
      
      <section className="movies-section">
        <div className="container">
          <h2 className="section-title">Movies in Halls</h2>
          <div className="movies-grid">
            {movies.map(movie => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </div>
      </section>

      <section className="top-rated-section">
        <div className="container">
          <h2 className="section-title">Top Rated Movies Now</h2>
          <div className="movies-grid">
            {topRatedMovies.map(movie => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </div>
      </section>

      <section className="testimonials-section">
        <div className="container">
          <h2 className="section-title">What Our Customers Say</h2>
          <div className="testimonials-grid">
            {testimonials.map(testimonial => (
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

export default Home;