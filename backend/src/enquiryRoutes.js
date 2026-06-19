const express = require('express');
const { validateEnquiry } = require('./validators');

const router = express.Router();

// In-memory store (swap with MongoDB collection for production)
const enquiries = [];

// POST /api/enquiry
router.post('/', (req, res) => {
  try {
    const { name, email, phone } = req.body;

    if (!name && !email && !phone) {
      return res.status(400).json({
        success: false,
        message: 'Request body is empty. Please provide name, email, and phone.',
      });
    }

    const errors = validateEnquiry({ name, email, phone });
    if (errors.length > 0) {
      return res.status(422).json({ success: false, message: 'Validation failed.', errors });
    }

    const enquiry = {
      id: Date.now().toString(),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      workshop: 'AI & Robotics Summer Workshop',
      submittedAt: new Date().toISOString(),
    };

    enquiries.push(enquiry);
    console.log(`[ENQUIRY] New: ${enquiry.name} <${enquiry.email}>`);

    return res.status(201).json({
      success: true,
      message: 'Thank you for your enquiry! We will get in touch with you shortly.',
      data: { id: enquiry.id, name: enquiry.name, submittedAt: enquiry.submittedAt },
    });
  } catch (error) {
    console.error('[ERROR]', error);
    return res.status(500).json({ success: false, message: 'Internal server error. Please try again later.' });
  }
});

// GET /api/enquiry  (admin: view all submissions)
router.get('/', (req, res) => {
  res.json({ success: true, count: enquiries.length, data: enquiries });
});

module.exports = router;
