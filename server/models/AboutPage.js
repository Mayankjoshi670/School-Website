import mongoose from 'mongoose';

const aboutPageSchema = new mongoose.Schema({
  pageType: {
    type: String,
    enum: ['about', 'vision', 'mission', 'aim', 'principal'],
    required: true,
    unique: true
  },
  title: String,
  content: String,
  image: String,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('AboutPage', aboutPageSchema);
