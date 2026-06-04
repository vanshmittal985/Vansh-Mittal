const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
  name:         { type: String, required: true },
  email:        { type: String, required: true },
  phone:        { type: String, required: true },
  businessName: { type: String, default: '' },
  package:      { type: String, enum: ['basic','medium','high'], required: true },
  message:      { type: String, default: '' },
  files: [{
    filename:     String,
    originalname: String,
    path:         String
  }],
  status:      { type: String, enum: ['pending','reviewing','approved','rejected'], default: 'pending' },
  adminNotes:  { type: String, default: '' },
  createdAt:   { type: Date, default: Date.now }
});

module.exports = mongoose.model('Contact', contactSchema);
