import mongoose from 'mongoose';

const sliderSchema = new mongoose.Schema({
  title: String,
  image: String,
  description: String,
  order: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Slider', sliderSchema);
