const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema({
  title: { type: String, required: [true, 'Title is required'], trim: true },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['Rights', 'Scheme', 'Helpline', 'Organization']
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    trim: true,
    minlength: [20, 'Description must be at least 20 characters']
  },
  contactNumber: { type: String, trim: true, default: '' },
  websiteLink: {
    type: String,
    trim: true,
    default: '',
    validate: {
      validator: (v) => !v || /^https?:\/\/[^\s]+\.[^\s]+$/i.test(v),
      message: 'Website link must be a valid URL (http or https)'
    }
  },
  dateAdded: { type: Date, default: Date.now, immutable: true }
});

module.exports = mongoose.model('Resource', resourceSchema);
