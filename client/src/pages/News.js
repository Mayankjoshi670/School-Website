import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import '../styles/home.css';

const News = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      const response = await api.get('/public/news');
      setNews(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch news:', error);
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1 style={{ color: 'var(--primary-color)', margin: '30px 0', textAlign: 'center' }}>📰 News</h1>

      {loading ? (
        <p>Loading...</p>
      ) : news.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#9ca3af' }}>No news available</p>
      ) : (
        <div className="items-grid">
          {news.map((newsItem) => (
            <div key={newsItem._id} className="card">
              {newsItem.image && (
                <img src={newsItem.image} alt={newsItem.title} className="card-image" />
              )}
              <div className="card-content">
                <h3 className="card-title">{newsItem.title}</h3>
                <p className="card-date">{new Date(newsItem.publishDate).toLocaleDateString()}</p>
                <p className="card-description">{newsItem.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default News;
