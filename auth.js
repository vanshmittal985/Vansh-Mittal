const express = require('express');
const router  = express.Router();
const User    = require('../models/User');

router.get('/login',    (req, res) => res.render('auth/login',    { title: 'Login - Vansh Media' }));
router.get('/register', (req, res) => res.render('auth/register', { title: 'Register - Vansh Media' }));

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user || !(await user.comparePassword(password))) {
      req.flash('error_msg', 'Invalid email or password');
      return res.redirect('/auth/login');
    }
    if (!user.isActive) {
      req.flash('error_msg', 'Account deactivated. Contact admin.');
      return res.redirect('/auth/login');
    }
    req.session.user = {
      id: user._id, name: user.name, email: user.email,
      role: user.role, package: user.package
    };
    req.flash('success_msg', `Welcome back, ${user.name}!`);
    if (user.role === 'superadmin') return res.redirect('/superadmin/dashboard');
    if (user.role === 'admin')      return res.redirect('/admin/dashboard');
    res.redirect('/user/dashboard');
  } catch (err) {
    req.flash('error_msg', 'Login failed. Try again.');
    res.redirect('/auth/login');
  }
});

router.post('/register', async (req, res) => {
  try {
    const { name, email, phone, password, confirmPassword } = req.body;
    if (password !== confirmPassword) {
      req.flash('error_msg', 'Passwords do not match');
      return res.redirect('/auth/register');
    }
    if (await User.findOne({ email: email.toLowerCase() })) {
      req.flash('error_msg', 'Email already registered');
      return res.redirect('/auth/register');
    }
    await User.create({ name, email, phone, password });
    req.flash('success_msg', 'Account created! Please login.');
    res.redirect('/auth/login');
  } catch (err) {
    req.flash('error_msg', 'Registration failed: ' + err.message);
    res.redirect('/auth/register');
  }
});

router.get('/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/');
});

// One-time setup route to create superadmin
router.get('/setup', async (req, res) => {
  try {
    const exists = await User.findOne({ role: 'superadmin' });
    if (exists) return res.json({ msg: 'Super Admin already exists. Login with existing credentials.' });
    await User.create({
      name: 'Super Admin',
      email: 'superadmin@vanshmedia.com',
      password: 'VanshMedia@2024',
      role: 'superadmin'
    });
    res.json({ msg: '✅ Super Admin created!', email: 'superadmin@vanshmedia.com', password: 'VanshMedia@2024' });
  } catch (err) {
    res.json({ error: err.message });
  }
});

module.exports = router;
