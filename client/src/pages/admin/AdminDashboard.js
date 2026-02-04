import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const AdminDashboard = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const menuItems = [
    { title: 'Home Slider', path: '/admin/sliders', icon: '🖼️' },
    { title: 'About Pages', path: '/admin/about-pages', icon: '📖' },
    { title: 'Notices', path: '/admin/notices', icon: '📋' },
    { title: 'News', path: '/admin/news', icon: '📰' },
    { title: 'Gallery', path: '/admin/gallery', icon: '🖼️' },
    { title: 'Contact Settings', path: '/admin/contact-settings', icon: '📞' },
    { title: 'Contact Submissions', path: '/admin/contact-submissions', icon: '💬' }
  ];

  return (
    <div style={{ minHeight: '100vh', background: '#f5f5f5', padding: '20px' }}>
      <div className="container">
        <div style={{
          background: 'white',
          padding: '20px',
          borderRadius: '8px',
          marginBottom: '30px',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <h1 style={{ color: 'var(--primary-color)', margin: 0 }}>Admin Dashboard</h1>
          <button onClick={handleLogout} className="btn-danger">
            Logout
          </button>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '20px'
        }}>
          {menuItems.map((item) => (
            <div
              key={item.path}
              onClick={() => navigate(item.path)}
              style={{
                background: 'white',
                padding: '30px',
                borderRadius: '8px',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                border: '2px solid transparent'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--primary-color)';
                e.currentTarget.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.15)';
                e.currentTarget.style.transform = 'translateY(-5px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'transparent';
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
                e.currentTarget.style.transform = 'none';
              }}
            >
              <div style={{ fontSize: '2.5rem', marginBottom: '15px' }}>
                {item.icon}
              </div>
              <h3 style={{ color: 'var(--primary-color)', marginBottom: '10px' }}>
                {item.title}
              </h3>
              <p style={{ color: '#9ca3af', margin: 0 }}>Manage {item.title.toLowerCase()}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
