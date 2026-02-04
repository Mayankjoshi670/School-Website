import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import '../styles/home.css';

const About = () => {
  const [activeTab, setActiveTab] = useState('about');
  const [content, setContent] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAboutPage();
  }, [activeTab]);

  const fetchAboutPage = async () => {
    try {
      const response = await api.get(`/public/about/${activeTab}`);
      setContent(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch about page:', error);
      setLoading(false);
    }
  };

  const tabs = [
    { id: 'about', label: 'About School' },
    { id: 'vision', label: 'Vision' },
    { id: 'mission', label: 'Mission' },
    { id: 'aim', label: 'Aim' },
    { id: 'principal', label: "Principal's Desk" }
  ];

  return (
    <div className="container">
      <h1 style={{ color: 'var(--primary-color)', margin: '30px 0', textAlign: 'center' }}>About Us</h1>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '30px', flexWrap: 'wrap' }}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              padding: '10px 20px',
              borderRadius: '4px',
              border: '2px solid var(--primary-color)',
              background: activeTab === tab.id ? 'var(--primary-color)' : 'white',
              color: activeTab === tab.id ? 'white' : 'var(--primary-color)',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              fontWeight: '500'
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="card" style={{ marginBottom: '40px' }}>
          {content.image && (
            <img src={content.image} alt={content.title} className="card-image" />
          )}
          <div className="card-content">
            <h2 style={{ color: 'var(--primary-color)', marginBottom: '20px' }}>{content.title || 'Content not available'}</h2>
            <p style={{ lineHeight: '1.8', color: '#374151', whiteSpace: 'pre-wrap' }}>
              {content.content || 'This section is not yet configured.'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default About;
