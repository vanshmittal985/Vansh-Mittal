const express = require('express');
const router  = express.Router();
const multer  = require('multer');
const path    = require('path');
const fs      = require('fs');
const Contact = require('../models/Contact');

const uploadDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename:    (req, file, cb) => cb(null, Date.now() + '-' + file.originalname.replace(/\s+/g, '_'))
});
const upload = multer({ storage, limits: { fileSize: 10 * 1024 * 1024 } });

// Public pages
router.get('/',        (req, res) => res.render('index',    { title: 'Vansh Media - Social Media Agency' }));
router.get('/services',(req, res) => res.render('services', { title: 'Services - Vansh Media' }));
router.get('/pricing', (req, res) => res.render('pricing',  { title: 'Pricing - Vansh Media' }));
router.get('/contact', (req, res) => res.render('contact',  { title: 'Contact - Vansh Media' }));
router.get('/ping',    (req, res) => res.json({ status: 'alive', time: new Date() }));

// Contact form submit
router.post('/contact', upload.array('files', 5), async (req, res) => {
  try {
    const { name, email, phone, businessName, package: pkg, message } = req.body;
    const files = (req.files || []).map(f => ({
      filename: f.filename, originalname: f.originalname, path: f.path
    }));
    await Contact.create({ name, email, phone, businessName, package: pkg, message, files });
    req.flash('success_msg', 'Aapki inquiry submit ho gayi! Hum 24 ghante mein contact karenge.');
    res.redirect('/contact');
  } catch (err) {
    console.error(err);
    req.flash('error_msg', 'Kuch problem aayi. Dobara try karein.');
    res.redirect('/contact');
  }
});

module.exports = router;
