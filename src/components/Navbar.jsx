import React, { useState, useContext, } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHome, faFilm, faTicket, faUser, faSearch } from '@fortawesome/free-solid-svg-icons';
import { filterData }  from './Filter';
import { movies } from './MovieData';
import { FilterDataContext } from '../utils/context';


const Navbar = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { searchData, setSearchData } = useContext(FilterDataContext);
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault();
    const data = filterData(searchQuery,movies)
    setSearchData(data)
    
    // navigate("/movie")

    setSearchQuery('');
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-left">
          <Link to="/" className="logo">
            <img src="/logo.png" alt="CineVerse" />
            <span>CineVerse</span>
          </Link>
        </div>

        <div className="nav-center">
          <div className={`search-container ${isSearchOpen ? 'active' : ''}`}>
            <form onSubmit={handleSearch} className="search-form">
              <input
                type="text"
                placeholder="Search films..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
              
            </form>
          </div>
          <button 
            className="search-toggle"
            onClick={() => setIsSearchOpen(!isSearchOpen)}
          >
            <FontAwesomeIcon icon={faSearch} /> Search
          </button>
        </div>

        <div className="nav-right">
          <Link to="/" className="nav-link" title="Home">
            <FontAwesomeIcon icon={faHome} />Home 
          </Link>
          <Link to="/movies" className="nav-link" title="Movies">
            <FontAwesomeIcon icon={faFilm} />Movies
          </Link>
          <Link to="/bookings" className="nav-link" title="Bookings">
            <FontAwesomeIcon icon={faTicket} />Bookings
          </Link>
          <Link to="/login" className="nav-link" title="Login">
            <FontAwesomeIcon icon={faUser} />Login
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
