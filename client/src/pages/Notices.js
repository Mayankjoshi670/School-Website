import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import '../styles/home.css';

const Notices = () => {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotices();
  }, []);

  const fetchNotices = async () => {
    try {
      const response = await api.get('/public/notices');
      setNotices(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch notices:', error);
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1 style={{ color: 'var(--primary-color)', margin: '30px 0', textAlign: 'center' }}>📋 Notices</h1>

      {loading ? (
        <p>Loading...</p>
      ) : notices.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#9ca3af' }}>No notices available</p>
      ) : (
        <div className="items-grid">
          {notices.map((notice) => (
            <div key={notice._id} className="card">
              <div className="card-content">
                <h3 className="card-title">{notice.title}</h3>
                <p className="card-date">{new Date(notice.publishDate).toLocaleDateString()}</p>
                <p className="card-description">{notice.description}</p>
                {notice.attachment && (
                  <a href={notice.attachment} target="_blank" rel="noopener noreferrer" className="read-more">
                    📎 Download Attachment
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Notices;
