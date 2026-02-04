import mongoose from 'mongoose';

const contactSchema = new mongoose.Schema({
  address: String,
  phone: String,
  email: String,
  mapUrl: String,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Contact', contactSchema);
