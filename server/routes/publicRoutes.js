import express from 'express';
import {
  getHomeData,
  getAboutPage,
  getPrincipalDesk,
  getAllNotices,
  getAllNews,
  getGalleryImages,
  getContactInfo,
  submitContactForm
} from '../controllers/publicController.js';

const router = express.Router();
 
router.get('/home', getHomeData);
router.get('/about/:type', getAboutPage);
router.get('/principal', getPrincipalDesk);
router.get('/notices', getAllNotices);
router.get('/news', getAllNews);
router.get('/gallery', getGalleryImages);
router.get('/contact-info', getContactInfo);
router.post('/contact-form', submitContactForm);

export default router;
