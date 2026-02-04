import React, { useState, useEffect } from 'react';
import api from '../../utils/api';

const AdminNews = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    image: '',
    publishDate: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      const response = await api.get('/admin/news');
      setNews(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch news:', error);
      setLoading(false);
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
    try {
      if (editingId) {
        await api.put(`/admin/news/${editingId}`, formData);
        setEditingId(null);
      } else {
        await api.post('/admin/news', formData);
      }
      setFormData({ title: '', description: '', image: '', publishDate: new Date().toISOString().split('T')[0] });
      fetchNews();
    } catch (error) {
      console.error('Failed to save news:', error);
    }
  };

  const handleEdit = (newsItem) => {
    setEditingId(newsItem._id);
    setFormData({
      title: newsItem.title,
      description: newsItem.description,
      image: newsItem.image || '',
      publishDate: new Date(newsItem.publishDate).toISOString().split('T')[0]
    });
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await api.delete(`/admin/news/${id}`);
        fetchNews();
      } catch (error) {
        console.error('Failed to delete news:', error);
      }
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ color: 'var(--primary-color)', marginBottom: '20px' }}>📰 Manage News</h2>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
        {/* Form */}
        <div className="card">
          <div className="card-content">
            <h3 style={{ color: 'var(--primary-color)', marginBottom: '20px' }}>
              {editingId ? 'Edit News' : 'Add New News'}
            </h3>
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Title *</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  style={{ width: '100%' }}
                />
              </div>

              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Description *</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  style={{ width: '100%', minHeight: '100px' }}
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
              </div>

              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Publish Date</label>
                <input
                  type="date"
                  name="publishDate"
                  value={formData.publishDate}
                  onChange={handleChange}
                  style={{ width: '100%' }}
                />
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button type="submit" className="btn-primary">
                  {editingId ? 'Update' : 'Add'}
                </button>
                {editingId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingId(null);
                      setFormData({ title: '', description: '', image: '', publishDate: new Date().toISOString().split('T')[0] });
                    }}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* List */}
        <div>
          <h3 style={{ color: 'var(--primary-color)', marginBottom: '15px' }}>Existing News</h3>
          {loading ? (
            <p>Loading...</p>
          ) : news.length === 0 ? (
            <p style={{ color: '#9ca3af' }}>No news yet</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '500px', overflowY: 'auto' }}>
              {news.map((newsItem) => (
                <div
                  key={newsItem._id}
                  className="card"
                  style={{ marginBottom: 0 }}
                >
                  <div className="card-content">
                    <h4 style={{ margin: '0 0 5px 0', color: 'var(--primary-color)', fontSize: '0.95rem' }}>
                      {newsItem.title}
                    </h4>
                    <p style={{ margin: '5px 0', color: '#9ca3af', fontSize: '0.85rem' }}>
                      {new Date(newsItem.publishDate).toLocaleDateString()}
                    </p>
                    <div style={{ display: 'flex', gap: '10px', marginTop: '8px' }}>
                      <button
                        onClick={() => handleEdit(newsItem)}
                        style={{ flex: 1, padding: '6px', background: 'var(--secondary-color)', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.9rem' }}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(newsItem._id)}
                        style={{ flex: 1, padding: '6px', background: 'var(--danger-color)', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.9rem' }}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminNews;
