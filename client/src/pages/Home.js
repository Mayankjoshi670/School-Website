import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import '../styles/home.css';

const Home = () => {
  const [homeData, setHomeData] = useState({
    sliders: [],
    latestNotices: [],
    latestNews: []
  });
  const [loading, setLoading] = useState(true);
  // 1. Add state for the current slide index
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    fetchHomeData();
  }, []);

  // 2. Add an effect to handle auto-playing the slides
  useEffect(() => {
    if (homeData.sliders.length > 1) {
      const slideInterval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % homeData.sliders.length);
      }, 3000); // Changes slide every 5 seconds

      return () => clearInterval(slideInterval);
    }
  }, [homeData.sliders]);

  const fetchHomeData = async () => {
    try {
      const response = await api.get('/public/home');
      setHomeData(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch home data:', error);
      setLoading(false);
    }
  };

  if (loading) return <div className="container"><p>Loading...</p></div>;

  return (
    <div className="container">
      {/* Updated Slider Container */}
      <div className="slider-container">
        {homeData.sliders.length > 0 ? (
          <>
            <img 
              src={homeData.sliders[currentSlide].image} 
              alt={`Banner ${currentSlide + 1}`} 
              className="slider-image" 
            />
            
            {/* 3. Added Navigation Dots */}
            <div className="slider-dots">
              {homeData.sliders.map((_, index) => (
                <span 
                  key={index} 
                  className={`dot ${index === currentSlide ? 'active' : ''}`}
                  onClick={() => setCurrentSlide(index)}
                ></span>
              ))}
            </div>
          </>
        ) : (
          <div className="no-banner">No Banner Available</div>
        )}
      </div>

      {/* ... Rest of your component (Hero, Highlights, etc.) remains the same ... */}
      <div className="hero">
        <h1>Welcome to Our School</h1>
        <p>A premier educational institution dedicated to excellence in academics and character development.</p>
      </div>
      
      {/* (Keep your existing highlights, notices, and news mapping here) */}
    </div>
  );
};

export default Home;