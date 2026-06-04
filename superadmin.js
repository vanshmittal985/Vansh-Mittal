const express = require('express');
const router  = express.Router();
const User    = require('../models/User');
const Contact = require('../models/Contact');
const { isSuperAdmin } = require('../middleware/auth');

router.use(isSuperAdmin);

router.get('/dashboard', async (req, res) => {
  try {
    const totalUsers    = await User.countDocuments({ role: 'user' });
    const totalAdmins   = await User.countDocuments({ role: 'admin' });
    const totalInquiries= await Contact.countDocuments();
    const pendingCount  = await Contact.countDocuments({ status: 'pending' });
    const recent        = await Contact.find().sort({ createdAt: -1 }).limit(6);
    res.render('superadmin/dashboard', {
      title: 'Super Admin Dashboard',
      totalUsers, totalAdmins, totalInquiries, pendingCount, recent
    });
  } catch (err) { res.redirect('/'); }
});

router.get('/users', async (req, res) => {
  try {
    const users = await User.find({ role: { $ne: 'superadmin' } }).sort({ createdAt: -1 });
    res.render('superadmin/users', { title: 'Manage Users', users });
  } catch (err) { res.redirect('/superadmin/dashboard'); }
});

router.post('/create-admin', async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;
    await User.create({ name, email, phone, password, role: 'admin' });
    req.flash('success_msg', `Admin "${name}" created successfully`);
  } catch (err) {
    req.flash('error_msg', 'Error: ' + err.message);
  }
  res.redirect('/superadmin/users');
});

router.post('/users/:id/toggle', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    user.isActive = !user.isActive;
    await user.save();
    req.flash('success_msg', `User ${user.isActive ? 'activated' : 'deactivated'}`);
  } catch (err) { req.flash('error_msg', 'Error: ' + err.message); }
  res.redirect('/superadmin/users');
});

router.delete('/users/:id', async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    req.flash('success_msg', 'User deleted');
  } catch (err) { req.flash('error_msg', 'Error: ' + err.message); }
  res.redirect('/superadmin/users');
});

router.get('/inquiries', async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.render('superadmin/inquiries', { title: 'All Inquiries', contacts });
  } catch (err) { res.redirect('/superadmin/dashboard'); }
});

module.exports = router;
