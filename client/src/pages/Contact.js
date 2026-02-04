import React, { useState, useEffect } from 'react';
import api from '../utils/api';

const Contact = () => {
  const [contactInfo, setContactInfo] = useState({});
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    fetchContactInfo();
  }, []);

  const fetchContactInfo = async () => {
    try {
      const response = await api.get('/public/contact-info');
      setContactInfo(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch contact info:', error);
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
      await api.post('/public/contact-form', formData);
      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    } catch (error) {
      console.error('Failed to submit form:', error);
    }
  };

  return (
    <div className="container">
      <h1 style={{ color: 'var(--primary-color)', margin: '30px 0', textAlign: 'center' }}>📞 Contact Us</h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginBottom: '40px' }}>
        {/* Contact Info */}
        <div className="card">
          <div className="card-content">
            <h3 style={{ color: 'var(--primary-color)', marginBottom: '20px' }}>Contact Information</h3>
            
            <div style={{ marginBottom: '20px' }}>
              <h4>📍 Address</h4>
              <p>{contactInfo.address || '123 School Lane, City'}</p>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <h4>📞 Phone</h4>
              <p><a href={`tel:${contactInfo.phone}`}>{contactInfo.phone || '+1 (XXX) XXX-XXXX'}</a></p>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <h4>📧 Email</h4>
              <p><a href={`mailto:${contactInfo.email}`}>{contactInfo.email || 'info@school.com'}</a></p>
            </div>

            {contactInfo.mapUrl && (
              <div>
                <h4>🗺️ Location</h4>
                <iframe
                  title="School Location"
                  width="100%"
                  height="250"
                  src={contactInfo.mapUrl}
                  style={{ border: 0, borderRadius: '4px' }}
                  allowFullScreen=""
                  loading="lazy"
                ></iframe>
              </div>
            )}
          </div>
        </div>

        {/* Contact Form */}
        <div className="card">
          <div className="card-content">
            <h3 style={{ color: 'var(--primary-color)', marginBottom: '20px' }}>Send us a Message</h3>

            {submitted && (
              <div style={{
                padding: '15px',
                background: '#d1fae5',
                color: '#065f46',
                borderRadius: '4px',
                marginBottom: '20px'
              }}>
                ✓ Your message has been sent successfully!
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  style={{ width: '100%' }}
                />
              </div>

              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  style={{ width: '100%' }}
                />
              </div>

              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  style={{ width: '100%' }}
                />
              </div>

              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  style={{ width: '100%' }}
                />
              </div>

              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Message *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  style={{ width: '100%', resize: 'none' }}
                ></textarea>
              </div>

              <button type="submit" className="btn-primary" style={{ width: '100%' }}>
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
