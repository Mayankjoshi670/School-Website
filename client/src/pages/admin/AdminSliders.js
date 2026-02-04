import React, { useState, useEffect } from 'react';
import api from '../../utils/api';

const AdminSliders = () => {
  const [sliders, setSliders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    image: '',
    description: '',
    order: 0
  });

  useEffect(() => {
    fetchSliders();
  }, []);

  const fetchSliders = async () => {
    try {
      const response = await api.get('/admin/sliders');
      setSliders(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch sliders:', error);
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
        await api.put(`/admin/sliders/${editingId}`, formData);
        setEditingId(null);
      } else {
        await api.post('/admin/sliders', formData);
      }
      setFormData({ title: '', image: '', description: '', order: 0 });
      fetchSliders();
    } catch (error) {
      console.error('Failed to save slider:', error);
    }
  };

  const handleEdit = (slider) => {
    setEditingId(slider._id);
    setFormData({
      title: slider.title,
      image: slider.image,
      description: slider.description,
      order: slider.order
    });
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await api.delete(`/admin/sliders/${id}`);
        fetchSliders();
      } catch (error) {
        console.error('Failed to delete slider:', error);
      }
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ color: 'var(--primary-color)', marginBottom: '20px' }}>🖼️ Manage Home Slider</h2>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginBottom: '30px' }}>
        {/* Form */}
        <div className="card">
          <div className="card-content">
            <h3 style={{ color: 'var(--primary-color)', marginBottom: '20px' }}>
              {editingId ? 'Edit Slider' : 'Add New Slider'}
            </h3>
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
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  style={{ width: '100%', minHeight: '80px' }}
                ></textarea>
              </div>

              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Order</label>
                <input
                  type="number"
                  name="order"
                  value={formData.order}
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
                      setFormData({ title: '', image: '', description: '', order: 0 });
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
          <h3 style={{ color: 'var(--primary-color)', marginBottom: '15px' }}>Existing Sliders</h3>
          {loading ? (
            <p>Loading...</p>
          ) : sliders.length === 0 ? (
            <p style={{ color: '#9ca3af' }}>No sliders yet</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {sliders.map((slider) => (
                <div
                  key={slider._id}
                  className="card"
                  style={{ marginBottom: 0 }}
                >
                  <div className="card-content">
                    {slider.image && (
                      <img src={slider.image} alt={slider.title} style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '4px', marginBottom: '10px' }} />
                    )}
                    <h4 style={{ margin: '0 0 5px 0', color: 'var(--primary-color)' }}>
                      {slider.title}
                    </h4>
                    <p style={{ margin: '5px 0', color: '#9ca3af', fontSize: '0.9rem' }}>
                      Order: {slider.order}
                    </p>
                    <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                      <button
                        onClick={() => handleEdit(slider)}
                        style={{ flex: 1, padding: '8px', background: 'var(--secondary-color)', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(slider._id)}
                        style={{ flex: 1, padding: '8px', background: 'var(--danger-color)', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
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

export default AdminSliders;
