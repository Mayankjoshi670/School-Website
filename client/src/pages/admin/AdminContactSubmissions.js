import React, { useState, useEffect } from 'react';
import api from '../../utils/api';

const AdminContactSubmissions = () => {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSubmissions();
  }, []);

  const fetchSubmissions = async () => {
    try {
      const response = await api.get('/admin/contact-submissions');
      setSubmissions(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch submissions:', error);
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await api.delete(`/admin/contact-submissions/${id}`);
        fetchSubmissions();
      } catch (error) {
        console.error('Failed to delete submission:', error);
      }
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ color: 'var(--primary-color)', marginBottom: '20px' }}>💬 Contact Form Submissions</h2>

      {loading ? (
        <p>Loading...</p>
      ) : submissions.length === 0 ? (
        <p style={{ color: '#9ca3af' }}>No submissions yet</p>
      ) : (
        <div style={{ display: 'grid', gap: '20px' }}>
          {submissions.map((submission) => (
            <div key={submission._id} className="card">
              <div className="card-content">
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '15px' }}>
                  <div>
                    <h4 style={{ color: 'var(--primary-color)', marginBottom: '5px' }}>Name</h4>
                    <p style={{ margin: 0 }}>{submission.name}</p>
                  </div>
                  <div>
                    <h4 style={{ color: 'var(--primary-color)', marginBottom: '5px' }}>Email</h4>
                    <p style={{ margin: 0 }}>
                      <a href={`mailto:${submission.email}`}>{submission.email}</a>
                    </p>
                  </div>
                  <div>
                    <h4 style={{ color: 'var(--primary-color)', marginBottom: '5px' }}>Phone</h4>
                    <p style={{ margin: 0 }}>{submission.phone || 'N/A'}</p>
                  </div>
                  <div>
                    <h4 style={{ color: 'var(--primary-color)', marginBottom: '5px' }}>Date</h4>
                    <p style={{ margin: 0, color: '#9ca3af', fontSize: '0.9rem' }}>
                      {new Date(submission.submittedAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                {submission.subject && (
                  <div style={{ marginBottom: '15px' }}>
                    <h4 style={{ color: 'var(--primary-color)', marginBottom: '5px' }}>Subject</h4>
                    <p style={{ margin: 0 }}>{submission.subject}</p>
                  </div>
                )}

                <div style={{ marginBottom: '15px' }}>
                  <h4 style={{ color: 'var(--primary-color)', marginBottom: '5px' }}>Message</h4>
                  <p style={{ margin: 0, whiteSpace: 'pre-wrap', lineHeight: '1.6' }}>{submission.message}</p>
                </div>

                <button
                  onClick={() => handleDelete(submission._id)}
                  className="btn-danger"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminContactSubmissions;
