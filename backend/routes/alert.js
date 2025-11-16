const express = require('express');
const jwt = require('jsonwebtoken');
const twilio = require('twilio');
const nodemailer = require('nodemailer');

const User = require('../models/User');
const Contact = require('../models/Contact');
const Alert = require('../models/Alert');

const router = express.Router();

/* ---------------------- AUTH MIDDLEWARE ---------------------- */
const auth = (req, res, next) => {
  const token = req.header('x-auth-token') || req.body.token;
  if (!token) return res.status(401).json({ msg: 'No auth token' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: decoded.id }; // ✅ ensure consistent structure
    next();
  } catch (e) {
    console.error('JWT verification failed:', e.message);
    return res.status(401).json({ msg: 'Token invalid' });
  }
};

/* ---------------------- SEND ALERT ---------------------- */
// @route   POST /api/alert
// @desc    Send SOS alert via Email, SMS, and WebSocket
// @access  Private
router.post('/', auth, async (req, res) => {
  try {
    const userId = req.user.id;
    const { lat, lng, message } = req.body;

    // Get user
    const user = await User.findById(userId).select('name email');
    if (!user) return res.status(404).json({ msg: 'User not found' });

    // Get user's emergency contacts
    const contacts = await Contact.find({ user: userId });
    if (!contacts || contacts.length === 0) {
      return res.status(400).json({ msg: 'No emergency contacts found' });
    }

    // Prepare alert text + map link
    const mapLink = lat && lng
      ? `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`
      : 'Location not provided';

    const alertText = `${user.name || 'User'} sent an SOS: ${
      message || 'Please help!'
    }\n📍 Location: ${mapLink}`;

    /* ---------------------- SEND SMS (TWILIO) ---------------------- */
    const smsResults = [];
    if (
      process.env.TWILIO_ACCOUNT_SID &&
      process.env.TWILIO_AUTH_TOKEN &&
      process.env.TWILIO_PHONE_NUMBER
    ) {
      const client = twilio(
        process.env.TWILIO_ACCOUNT_SID,
        process.env.TWILIO_AUTH_TOKEN
      );

      for (const c of contacts) {
        if (!c.phone) continue;
        try {
          const sms = await client.messages.create({
            to: c.phone,
            from: process.env.TWILIO_PHONE_NUMBER,
            body: alertText,
          });
          smsResults.push({ to: c.phone, sid: sms.sid, status: sms.status });
        } catch (err) {
          smsResults.push({ to: c.phone, error: err.message });
        }
      }
    } else {
      contacts.forEach((c) => {
        if (c.phone)
          smsResults.push({ to: c.phone, info: 'TWILIO_NOT_CONFIGURED' });
      });
    }

    /* ---------------------- SEND EMAIL (NODEMAILER) ---------------------- */
    const emailResults = [];
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      const transporter = nodemailer.createTransport({
        service: process.env.EMAIL_SERVICE || 'gmail',
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });

      for (const c of contacts) {
        if (!c.email) continue;
        try {
          const info = await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: c.email,
            subject: '🚨 SOS Alert - SmartPanic',
            text: alertText,
            html: `<p>${alertText.replace(/\n/g, '<br>')}</p><p><a href="${mapLink}">📍 Open location</a></p>`,
          });
          emailResults.push({ to: c.email, messageId: info.messageId });
        } catch (err) {
          emailResults.push({ to: c.email, error: err.message });
        }
      }
    } else {
      contacts.forEach((c) => {
        if (c.email)
          emailResults.push({ to: c.email, info: 'EMAIL_NOT_CONFIGURED' });
      });
    }

    /* ---------------------- SAVE ALERT TO DB ---------------------- */
    const alertDoc = new Alert({
      user: userId,
      message: message || 'SOS',
      location: { type: 'Point', coordinates: [lng || 0, lat || 0] },
      contacts: contacts.map((c) => ({
        name: c.name,
        phone: c.phone,
        email: c.email,
      })),
      smsResults,
      emailResults,
    });

    await alertDoc.save();

    /* ---------------------- RESPONSE ---------------------- */
    return res.json({
      msg: 'Alert processed successfully 🚨',
      alertId: alertDoc._id,
      smsResults,
      emailResults,
    });
  } catch (err) {
    console.error('Alert error:', err);
    return res
      .status(500)
      .json({ msg: 'Failed to process alert', error: err.message });
  }
});

/* ---------------------- GET ALERT HISTORY ---------------------- */
// @route   GET /api/alert/history
// @desc    Fetch all past alerts for logged-in user
// @access  Private
router.get('/history', auth, async (req, res) => {
  try {
    const alerts = await Alert.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(alerts);
  } catch (err) {
    console.error('Alert history error:', err);
    res.status(500).json({ msg: 'Failed to fetch alerts' });
  }
});

module.exports = router;