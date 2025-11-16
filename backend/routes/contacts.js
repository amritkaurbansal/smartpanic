
const express = require('express');
const { check, validationResult } = require('express-validator');
const Contact = require('../models/Contact');
const jwt = require('jsonwebtoken');
const sendMail = require('../utils/mailer'); 

const router = express.Router(); 
const auth = (req, res, next) => {
  const token = req.header('x-auth-token');
  if (!token) return res.status(401).json({ msg: 'No token, authorization denied' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; 
    next();
  } catch (err) {
    res.status(401).json({ msg: 'Token is not valid' });
  }
};
router.post('/alert', auth, async (req, res) => {
  try {
    const userContacts = await Contact.find({ user: req.user.id });

    if (userContacts.length === 0) {
      return res.status(400).json({ msg: 'No contacts to send alert to' });
    }

    const { message } = req.body;
    const alertMessage = message || 'Help! I am iny danger! Please assist me.';
    for (let contact of userContacts) {
      if (contact.email) {
        await sendMail(contact.email, 'Smart Panic Alert', alertMessage);
      }
    }

    res.json({ msg: 'Emergency alert sent to all contacts' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

router.post(
  '/',
  auth,
  [
    check('name', 'Name is required').not().isEmpty(),
    check('phone', 'Phone must be at least 10 digits').isLength({ min: 10 }),
    check('email', 'Please include a valid email').isEmail().optional(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { name, phone, email } = req.body;
      const contact = new Contact({
        user: req.user.id, 
        name,
        phone,
        email,
      });
      await contact.save();
      if (email) {
        await sendMail(
          email,
          'Smart Panic Contact Added',
          `Hello ${name}, your contact has been added successfully.`
        );
      }

      res.json(contact);
    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server Error');
    }
  }
);
router.get('/', auth, async (req, res) => {
  try {
    const contacts = await Contact.find({ user: req.user.id });
    res.json(contacts);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router; 
