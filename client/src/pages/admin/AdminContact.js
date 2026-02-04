import React, { useState, useEffect } from 'react';
import api from '../../utils/api';

const AdminContact = () => {
  const [contactInfo, setContactInfo] = useState({
    address: '',
    phone: '',
    email: '',
    mapUrl: ''
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchContactInfo();
  }, []);

  const fetchContactInfo = async () => {
    try {
      const response = await api.get('/admin/contact-settings');
      setContactInfo(response.data || { address: '', phone: '', email: '', mapUrl: '' });
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch contact info:', error);
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setContactInfo({
      ...contactInfo,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.put('/admin/contact-settings', contactInfo);
      alert('Contact information updated successfully!');
    } catch (error) {
      console.error('Failed to update contact info:', error);
    }
  };

  if (loading) return <div style={{ padding: '20px' }}>Loading...</div>;

  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ color: 'var(--primary-color)', marginBottom: '20px' }}>📞 Contact Settings</h2>

      <div className="card" style={{ maxWidth: '600px' }}>
        <div className="card-content">
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Address</label>
              <textarea
                name="address"
                value={contactInfo.address}
                onChange={handleChange}
                style={{ width: '100%', minHeight: '80px' }}
              ></textarea>
            </div>

            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Phone</label>
              <input
                type="tel"
                name="phone"
                value={contactInfo.phone}
                onChange={handleChange}
                style={{ width: '100%' }}
              />
            </div>

            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Email</label>
              <input
                type="email"
                name="email"
                value={contactInfo.email}
                onChange={handleChange}
                style={{ width: '100%' }}
              />
            </div>

            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Google Map Embed URL</label>
              <input
                type="text"
                name="mapUrl"
                value={contactInfo.mapUrl}
                onChange={handleChange}
                placeholder="https://www.google.com/maps/embed?pb=..."
                style={{ width: '100%' }}
              />
              <small style={{ color: '#9ca3af' }}>
                Get this from: Google Maps → Share → Embed a map
              </small>
            </div>

            <button type="submit" className="btn-primary">
              Save Settings
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminContact;
