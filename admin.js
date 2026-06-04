const express = require('express');
const router  = express.Router();
const Contact = require('../models/Contact');
const User    = require('../models/User');
const { isAdmin } = require('../middleware/auth');

router.use(isAdmin);

router.get('/dashboard', async (req, res) => {
  try {
    const total   = await Contact.countDocuments();
    const pending = await Contact.countDocuments({ status: 'pending' });
    const approved= await Contact.countDocuments({ status: 'approved' });
    const recent  = await Contact.find().sort({ createdAt: -1 }).limit(10);
    res.render('admin/dashboard', { title: 'Admin Dashboard', total, pending, approved, recent });
  } catch (err) { res.redirect('/'); }
});

router.get('/contacts', async (req, res) => {
  try {
    const filter = req.query.status ? { status: req.query.status } : {};
    const contacts = await Contact.find(filter).sort({ createdAt: -1 });
    res.render('admin/contacts', { title: 'Manage Inquiries', contacts, currentStatus: req.query.status || 'all' });
  } catch (err) { res.redirect('/admin/dashboard'); }
});

router.get('/contacts/:id', async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) { req.flash('error_msg', 'Inquiry not found'); return res.redirect('/admin/contacts'); }
    res.render('admin/contact-detail', { title: 'Inquiry Detail', contact });
  } catch (err) { res.redirect('/admin/contacts'); }
});

router.post('/contacts/:id/update', async (req, res) => {
  try {
    const { status, adminNotes } = req.body;
    await Contact.findByIdAndUpdate(req.params.id, { status, adminNotes });
    req.flash('success_msg', 'Status updated successfully');
    res.redirect('/admin/contacts/' + req.params.id);
  } catch (err) { res.redirect('/admin/contacts'); }
});

router.get('/users', async (req, res) => {
  try {
    const users = await User.find({ role: 'user' }).sort({ createdAt: -1 });
    res.render('admin/users', { title: 'Manage Clients', users });
  } catch (err) { res.redirect('/admin/dashboard'); }
});

router.post('/users/:id/package', async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.params.id, { package: req.body.package });
    req.flash('success_msg', 'Package updated');
    res.redirect('/admin/users');
  } catch (err) { res.redirect('/admin/users'); }
});

module.exports = router;
