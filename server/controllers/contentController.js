import Slider from '../models/Slider.js';
import AboutPage from '../models/AboutPage.js';
import Notice from '../models/Notice.js';
import News from '../models/News.js';
import Gallery from '../models/Gallery.js';
import Contact from '../models/Contact.js';
import ContactSubmission from '../models/ContactSubmission.js';

 
export const getSliders = async (req, res) => {
  try {
    const sliders = await Slider.find().sort({ order: 1 });
    res.json(sliders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const addSlider = async (req, res) => {
  try {
    const { title, image, description, order } = req.body;
    const slider = new Slider({ title, image, description, order });
    await slider.save();
    res.status(201).json(slider);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateSlider = async (req, res) => {
  try {
    const slider = await Slider.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(slider);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteSlider = async (req, res) => {
  try {
    await Slider.findByIdAndDelete(req.params.id);
    res.json({ message: 'Slider deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ===== ABOUT PAGES MANAGEMENT =====
export const getAboutPages = async (req, res) => {
  try {
    const pages = await AboutPage.find();
    res.json(pages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAboutPageByType = async (req, res) => {
  try {
    const page = await AboutPage.findOne({ pageType: req.params.type });
    res.json(page || {});
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const upsertAboutPage = async (req, res) => {
  try {
    const { pageType, title, content, image } = req.body;
    const page = await AboutPage.findOneAndUpdate(
      { pageType },
      { title, content, image, updatedAt: new Date() },
      { upsert: true, new: true }
    );
    res.status(200).json(page);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ===== NOTICES MANAGEMENT =====
export const getNotices = async (req, res) => {
  try {
    const notices = await Notice.find().sort({ publishDate: -1 });
    res.json(notices);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const addNotice = async (req, res) => {
  try {
    const { title, description, attachment, publishDate } = req.body;
    const notice = new Notice({ title, description, attachment, publishDate });
    await notice.save();
    res.status(201).json(notice);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateNotice = async (req, res) => {
  try {
    const notice = await Notice.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(notice);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteNotice = async (req, res) => {
  try {
    await Notice.findByIdAndDelete(req.params.id);
    res.json({ message: 'Notice deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ===== NEWS MANAGEMENT =====
export const getNews = async (req, res) => {
  try {
    const news = await News.find().sort({ publishDate: -1 });
    res.json(news);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const addNews = async (req, res) => {
  try {
    const { title, description, image, publishDate } = req.body;
    const news = new News({ title, description, image, publishDate });
    await news.save();
    res.status(201).json(news);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateNews = async (req, res) => {
  try {
    const news = await News.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(news);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteNews = async (req, res) => {
  try {
    await News.findByIdAndDelete(req.params.id);
    res.json({ message: 'News deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ===== GALLERY MANAGEMENT =====
export const getGallery = async (req, res) => {
  try {
    const { category } = req.query;
    const query = category ? { category } : {};
    const gallery = await Gallery.find(query).sort({ createdAt: -1 });
    res.json(gallery);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const addGalleryImage = async (req, res) => {
  try {
    const { title, image, category, description } = req.body;
    const galleryItem = new Gallery({ title, image, category, description });
    await galleryItem.save();
    res.status(201).json(galleryItem);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateGalleryImage = async (req, res) => {
  try {
    const galleryItem = await Gallery.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(galleryItem);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteGalleryImage = async (req, res) => {
  try {
    await Gallery.findByIdAndDelete(req.params.id);
    res.json({ message: 'Gallery image deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ===== CONTACT SETTINGS =====
export const getContactSettings = async (req, res) => {
  try {
    const contact = await Contact.findOne();
    res.json(contact || {});
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateContactSettings = async (req, res) => {
  try {
    const { address, phone, email, mapUrl } = req.body;
    let contact = await Contact.findOne();
    
    if (!contact) {
      contact = new Contact({ address, phone, email, mapUrl });
    } else {
      contact.address = address;
      contact.phone = phone;
      contact.email = email;
      contact.mapUrl = mapUrl;
      contact.updatedAt = new Date();
    }
    
    await contact.save();
    res.json(contact);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ===== CONTACT SUBMISSIONS =====
export const getContactSubmissions = async (req, res) => {
  try {
    const submissions = await ContactSubmission.find().sort({ submittedAt: -1 });
    res.json(submissions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteContactSubmission = async (req, res) => {
  try {
    await ContactSubmission.findByIdAndDelete(req.params.id);
    res.json({ message: 'Submission deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
