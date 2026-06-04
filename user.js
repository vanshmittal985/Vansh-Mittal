const express = require('express');
const router  = express.Router();
const Contact = require('../models/Contact');
const User    = require('../models/User');
const { isLoggedIn } = require('../middleware/auth');

router.use(isLoggedIn);

router.get('/dashboard', async (req, res) => {
  try {
    const myInquiries = await Contact.find({ email: req.session.user.email }).sort({ createdAt: -1 });
    const userDoc = await User.findById(req.session.user.id);
    res.render('user/dashboard', { title: 'My Dashboard', myInquiries, userDoc });
  } catch (err) { res.redirect('/'); }
});

router.get('/profile', async (req, res) => {
  try {
    const userDoc = await User.findById(req.session.user.id);
    res.render('user/profile', { title: 'My Profile', userDoc });
  } catch (err) { res.redirect('/user/dashboard'); }
});

module.exports = router;
