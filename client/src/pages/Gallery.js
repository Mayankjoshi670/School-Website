import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import '../styles/home.css';

const Gallery = () => {
  const [images, setImages] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);

  const categories = ['events', 'functions', 'activities', 'achievements', 'other'];

  useEffect(() => {
    fetchGallery();
  }, [selectedCategory]);

  const fetchGallery = async () => {
    try {
      const url = selectedCategory 
        ? `/public/gallery?category=${selectedCategory}`
        : '/public/gallery';
      const response = await api.get(url);
      setImages(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch gallery:', error);
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1 style={{ color: 'var(--primary-color)', margin: '30px 0', textAlign: 'center' }}>🖼️ Gallery</h1>

      {/* Category Filter */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '30px', flexWrap: 'wrap', justifyContent: 'center' }}>
        <button
          onClick={() => setSelectedCategory('')}
          style={{
            padding: '8px 16px',
            borderRadius: '4px',
            border: '2px solid var(--primary-color)',
            background: !selectedCategory ? 'var(--primary-color)' : 'white',
            color: !selectedCategory ? 'white' : 'var(--primary-color)',
            cursor: 'pointer',
            fontWeight: '500'
          }}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            style={{
              padding: '8px 16px',
              borderRadius: '4px',
              border: '2px solid var(--primary-color)',
              background: selectedCategory === cat ? 'var(--primary-color)' : 'white',
              color: selectedCategory === cat ? 'white' : 'var(--primary-color)',
              cursor: 'pointer',
              fontWeight: '500',
              textTransform: 'capitalize'
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Modal for Full Size Image */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 200,
            cursor: 'pointer'
          }}
        >
          <img
            src={selectedImage}
            alt="Full Size"
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '90%',
              maxHeight: '90vh',
              borderRadius: '8px'
            }}
          />
        </div>
      )}

      {/* Gallery Grid */}
      {loading ? (
        <p>Loading...</p>
      ) : images.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#9ca3af' }}>No images available</p>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
          gap: '20px',
          marginBottom: '40px'
        }}>
          {images.map((image) => (
            <div
              key={image._id}
              onClick={() => setSelectedImage(image.image)}
              style={{
                cursor: 'pointer',
                borderRadius: '8px',
                overflow: 'hidden',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                transition: 'transform 0.3s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              <img
                src={image.image}
                alt={image.title}
                style={{
                  width: '100%',
                  height: '250px',
                  objectFit: 'cover'
                }}
              />
              <div style={{ padding: '15px', background: 'white' }}>
                <h4 style={{ color: 'var(--primary-color)', margin: '0 0 5px 0' }}>
                  {image.title}
                </h4>
                <p style={{ color: '#9ca3af', margin: '0', fontSize: '0.9rem', textTransform: 'capitalize' }}>
                  {image.category}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Gallery;
