import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ScrollToTop from "./components/Scroll-to-top";

import Home from "./pages/Home";
import Payment from "./pages/Payment";
import Booking from "./pages/Booking";
import Login from "./pages/Login";
import Movies from "./pages/Movies";

import Footer from "./components/footer";

import MovieDetails from "./pages/MovieDetails";
import "./styles.css";

import { FilterDataProvider } from "./utils/context";

function App() {
  return (
    <FilterDataProvider>
      <Router>
        <ScrollToTop />
        <div className="App">
          <Navbar />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/movies" element={<Movies />} />
            <Route path="/movie/:id" element={<MovieDetails />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/bookings" element={<Booking />} />{" "}
            {/* New Booking Route */}
            <Route path="/login" element={<Login />} />{" "}
            {/* New Booking Route */}
          </Routes>
          <Footer />
        </div>
      </Router>
    </FilterDataProvider>
  );
}

export default App;
