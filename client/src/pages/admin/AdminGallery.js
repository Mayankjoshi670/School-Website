import React, { useState, useEffect } from 'react';
import api from '../../utils/api';

const AdminGallery = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    image: '',
    category: 'events',
    description: ''
  });

  const categories = ['events', 'functions', 'activities', 'achievements', 'other'];

  useEffect(() => {
    fetchGallery();
  }, []);

  const fetchGallery = async () => {
    try {
      const response = await api.get('/admin/gallery');
      setImages(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch gallery:', error);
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
        await api.put(`/admin/gallery/${editingId}`, formData);
        setEditingId(null);
      } else {
        await api.post('/admin/gallery', formData);
      }
      setFormData({ title: '', image: '', category: 'events', description: '' });
      fetchGallery();
    } catch (error) {
      console.error('Failed to save image:', error);
    }
  };

  const handleEdit = (image) => {
    setEditingId(image._id);
    setFormData({
      title: image.title,
      image: image.image,
      category: image.category,
      description: image.description || ''
    });
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await api.delete(`/admin/gallery/${id}`);
        fetchGallery();
      } catch (error) {
        console.error('Failed to delete image:', error);
      }
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ color: 'var(--primary-color)', marginBottom: '20px' }}>🖼️ Manage Gallery</h2>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
        {/* Form */}
        <div className="card">
          <div className="card-content">
            <h3 style={{ color: 'var(--primary-color)', marginBottom: '20px' }}>
              {editingId ? 'Edit Image' : 'Add New Image'}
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
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Image URL *</label>
                <input
                  type="text"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  required
                  style={{ width: '100%' }}
                />
              </div>

              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Category</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  style={{ width: '100%' }}
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  style={{ width: '100%', minHeight: '80px' }}
                ></textarea>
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
                      setFormData({ title: '', image: '', category: 'events', description: '' });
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
          <h3 style={{ color: 'var(--primary-color)', marginBottom: '15px' }}>Existing Images</h3>
          {loading ? (
            <p>Loading...</p>
          ) : images.length === 0 ? (
            <p style={{ color: '#9ca3af' }}>No images yet</p>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', maxHeight: '500px', overflowY: 'auto' }}>
              {images.map((image) => (
                <div
                  key={image._id}
                  className="card"
                  style={{ marginBottom: 0 }}
                >
                  <img src={image.image} alt={image.title} style={{ width: '100%', height: '100px', objectFit: 'cover', borderRadius: '4px 4px 0 0' }} />
                  <div className="card-content" style={{ padding: '10px' }}>
                    <h4 style={{ margin: '0 0 3px 0', color: 'var(--primary-color)', fontSize: '0.85rem' }}>
                      {image.title}
                    </h4>
                    <p style={{ margin: '0', color: '#9ca3af', fontSize: '0.75rem', textTransform: 'capitalize' }}>
                      {image.category}
                    </p>
                    <div style={{ display: 'flex', gap: '5px', marginTop: '8px' }}>
                      <button
                        onClick={() => handleEdit(image)}
                        style={{ flex: 1, padding: '4px', background: 'var(--secondary-color)', color: 'white', border: 'none', borderRadius: '3px', cursor: 'pointer', fontSize: '0.8rem' }}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(image._id)}
                        style={{ flex: 1, padding: '4px', background: 'var(--danger-color)', color: 'white', border: 'none', borderRadius: '3px', cursor: 'pointer', fontSize: '0.8rem' }}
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

export default AdminGallery;
