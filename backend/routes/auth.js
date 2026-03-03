const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const router = express.Router();

// Mock users database
const users = [
  { id: 1, email: 'admin@ecowatch.com', password: '$2a$10$hash', role: 'admin' },
  { id: 2, email: 'researcher@ecowatch.com', password: '$2a$10$hash', role: 'researcher' },
  { id: 3, email: 'user@ecowatch.com', password: '$2a$10$hash', role: 'user' }
];

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(400).json({ msg: 'Invalid credentials' });
    }

    // For demo, accept any password
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'fallback_secret',
      { expiresIn: '24h' }
    );

    res.json({
      token,
      user: { id: user.id, email: user.email, role: user.role }
    });
  } catch (error) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Get user profile
router.get('/profile', require('../middleware/auth').auth, (req, res) => {
  const user = users.find(u => u.id === req.user.id);
  res.json({ id: user.id, email: user.email, role: user.role });
});

module.exports = router;