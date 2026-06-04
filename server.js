require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const flash = require('connect-flash');
const methodOverride = require('method-override');
const path = require('path');
const cron = require('node-cron');
const axios = require('axios');

const app = express();

// ── DATABASE ──────────────────────────────────────────────────
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.error('❌ MongoDB Error:', err));

// ── MIDDLEWARE ────────────────────────────────────────────────
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));
app.use(session({
  secret: process.env.SESSION_SECRET || 'vansh_media_secret',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 24 * 60 * 60 * 1000 }
}));
app.use(flash());
app.use((req, res, next) => {
  res.locals.success_msg = req.flash('success_msg');
  res.locals.error_msg = req.flash('error_msg');
  res.locals.user = req.session.user || null;
  next();
});

// ── ROUTES ────────────────────────────────────────────────────
app.use('/', require('./routes/public'));
app.use('/auth', require('./routes/auth'));
app.use('/admin', require('./routes/admin'));
app.use('/superadmin', require('./routes/superadmin'));
app.use('/user', require('./routes/user'));

// ── CRON JOB (prevent Render sleep mode) ─────────────────────
cron.schedule('*/14 * * * *', async () => {
  try {
    const url = process.env.RENDER_URL || `http://localhost:${process.env.PORT || 3000}`;
    await axios.get(url + '/ping');
    console.log(`✅ [${new Date().toLocaleTimeString()}] Site is awake!`);
  } catch (e) {
    console.log(`⚠️  Ping failed: ${e.message}`);
  }
});

// ── START ─────────────────────────────────────────────────────
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Vansh Media running on port ${PORT}`));
