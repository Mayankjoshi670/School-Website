import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Header from './components/Header';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import './styles/global.css';

// Public Pages
import Home from './pages/Home';
import About from './pages/About';
import Notices from './pages/Notices';
import News from './pages/News';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';

// Admin Pages
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminSliders from './pages/admin/AdminSliders';
import AdminAboutPages from './pages/admin/AdminAboutPages';
import AdminNotices from './pages/admin/AdminNotices';
import AdminNews from './pages/admin/AdminNews';
import AdminGallery from './pages/admin/AdminGallery';
import AdminContact from './pages/admin/AdminContact';
import AdminContactSubmissions from './pages/admin/AdminContactSubmissions';

function App() {
  return (
    <Router>
      <AuthProvider>
        <div style={{  display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <Header />
          <main style={{ flex: 1 }}>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/notices" element={<Notices />} />
              <Route path="/news" element={<News />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/contact" element={<Contact />} />

              {/* Admin Routes */}
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route
                path="/admin/dashboard"
                element={
                  <ProtectedRoute>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/sliders"
                element={
                  <ProtectedRoute>
                    <AdminSliders />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/about-pages"
                element={
                  <ProtectedRoute>
                    <AdminAboutPages />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/notices"
                element={
                  <ProtectedRoute>
                    <AdminNotices />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/news"
                element={
                  <ProtectedRoute>
                    <AdminNews />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/gallery"
                element={
                  <ProtectedRoute>
                    <AdminGallery />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/contact-settings"
                element={
                  <ProtectedRoute>
                    <AdminContact />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/contact-submissions"
                element={
                  <ProtectedRoute>
                    <AdminContactSubmissions />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </main>
          <Footer />
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
