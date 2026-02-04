import ContactSubmission from '../models/ContactSubmission.js';
import Notice from '../models/Notice.js';
import News from '../models/News.js';
import Gallery from '../models/Gallery.js';
import Contact from '../models/Contact.js';
import AboutPage from '../models/AboutPage.js';
import Slider from '../models/Slider.js';

// Get home page data (sliders, latest notices, latest news, highlights)
export const getHomeData = async (req, res) => {
  try {
    const sliders = await Slider.find().sort({ order: 1 });
    const latestNotices = await Notice.find().sort({ publishDate: -1 }).limit(3);
    const latestNews = await News.find().sort({ publishDate: -1 }).limit(3);
    
    res.json({
      sliders,
      latestNotices,
      latestNews
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get about page by type
export const getAboutPage = async (req, res) => {
  try {
    const page = await AboutPage.findOne({ pageType: req.params.type });
    res.json(page || { pageType: req.params.type, title: '', content: '', image: '' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get principal's desk
export const getPrincipalDesk = async (req, res) => {
  try {
    const principal = await AboutPage.findOne({ pageType: 'principal' });
    res.json(principal || { pageType: 'principal', title: '', content: '', image: '' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all notices
export const getAllNotices = async (req, res) => {
  try {
    const notices = await Notice.find().sort({ publishDate: -1 });
    res.json(notices);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all news
export const getAllNews = async (req, res) => {
  try {
    const news = await News.find().sort({ publishDate: -1 });
    res.json(news);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get gallery images
export const getGalleryImages = async (req, res) => {
  try {
    const { category } = req.query;
    const query = category ? { category } : {};
    const images = await Gallery.find(query).sort({ createdAt: -1 });
    res.json(images);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get contact settings
export const getContactInfo = async (req, res) => {
  try {
    const contact = await Contact.findOne();
    res.json(contact || { address: '', phone: '', email: '', mapUrl: '' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Submit contact form
export const submitContactForm = async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    const submission = new ContactSubmission({
      name,
      email,
      phone,
      subject,
      message
    });

    await submission.save();
    res.status(201).json({ message: 'Form submitted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
