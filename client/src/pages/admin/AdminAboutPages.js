import React, { useState, useEffect } from 'react';
import api from '../../utils/api';

const AdminAboutPages = () => {
  const [activeTab, setActiveTab] = useState('about');
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    pageType: 'about',
    title: '',
    content: '',
    image: ''
  });

  const tabs = [
    { id: 'about', label: 'About School' },
    { id: 'vision', label: 'Vision' },
    { id: 'mission', label: 'Mission' },
    { id: 'aim', label: 'Aim' },
    { id: 'principal', label: "Principal's Desk" }
  ];

  useEffect(() => {
    fetchAboutPage();
  }, [activeTab]);

  const fetchAboutPage = async () => {
    try {
      const response = await api.get(`/admin/about-pages/${activeTab}`);
      setFormData({
        pageType: activeTab,
        title: response.data.title || '',
        content: response.data.content || '',
        image: response.data.image || ''
      });
    } catch (error) {
      console.error('Failed to fetch about page:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/admin/about-pages', formData);
      alert('Page updated successfully!');
      setLoading(false);
    } catch (error) {
      console.error('Failed to save page:', error);
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ color: 'var(--primary-color)', marginBottom: '20px' }}>📖 About Pages</h2>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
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
              fontWeight: '500'
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Form */}
      <div className="card" style={{ maxWidth: '800px' }}>
        <div className="card-content">
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Title</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                style={{ width: '100%' }}
              />
            </div>

            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Content</label>
              <textarea
                name="content"
                value={formData.content}
                onChange={handleChange}
                style={{ width: '100%', minHeight: '200px', fontFamily: 'inherit' }}
              ></textarea>
            </div>

            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Image URL</label>
              <input
                type="text"
                name="image"
                value={formData.image}
                onChange={handleChange}
                style={{ width: '100%' }}
              />
              {formData.image && (
                <img src={formData.image} alt="Preview" style={{ maxWidth: '200px', marginTop: '10px', borderRadius: '4px' }} />
              )}
            </div>

            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Saving...' : 'Save Page'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminAboutPages;
