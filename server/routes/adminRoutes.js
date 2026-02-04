import express from 'express';
import { loginAdmin, createDefaultAdmin } from '../controllers/adminController.js';
import { protect } from '../middleware/auth.js';
import {
  getSliders,
  addSlider,
  updateSlider,
  deleteSlider,
  getAboutPages,
  getAboutPageByType,
  upsertAboutPage,
  getNotices,
  addNotice,
  updateNotice,
  deleteNotice,
  getNews,
  addNews,
  updateNews,
  deleteNews,
  getGallery,
  addGalleryImage,
  updateGalleryImage,
  deleteGalleryImage,
  getContactSettings,
  updateContactSettings,
  getContactSubmissions,
  deleteContactSubmission
} from '../controllers/contentController.js';

const router = express.Router();

// Auth routes
router.post('/login', loginAdmin);
router.post('/create-admin', createDefaultAdmin); // Only use once to create default admin

// Protected routes (require authentication)
router.use(protect);

 
router.get('/sliders', getSliders);
router.post('/sliders', addSlider);
router.put('/sliders/:id', updateSlider);
router.delete('/sliders/:id', deleteSlider);

 
router.get('/about-pages', getAboutPages);
router.get('/about-pages/:type', getAboutPageByType);
router.post('/about-pages', upsertAboutPage);

 
router.get('/notices', getNotices);
router.post('/notices', addNotice);
router.put('/notices/:id', updateNotice);
router.delete('/notices/:id', deleteNotice);

 
router.get('/news', getNews);
router.post('/news', addNews);
router.put('/news/:id', updateNews);
router.delete('/news/:id', deleteNews);

 
router.get('/gallery', getGallery);
router.post('/gallery', addGalleryImage);
router.put('/gallery/:id', updateGalleryImage);
router.delete('/gallery/:id', deleteGalleryImage);

 
router.get('/contact-settings', getContactSettings);
router.put('/contact-settings', updateContactSettings);

 
router.get('/contact-submissions', getContactSubmissions);
router.delete('/contact-submissions/:id', deleteContactSubmission);

export default router;
