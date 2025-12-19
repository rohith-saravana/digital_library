const express = require('express');
const jwt = require('jsonwebtoken');
const Member = require('../models/Member');
const router = express.Router();

router.post('/register', async (req, res) => {
  try {
    const { email, password, name } = req.body;
    const member = new Member({ email, password, name });
    await member.save();
    
    const token = jwt.sign({ id: member._id }, process.env.JWT_SECRET);
    res.status(201).json({ 
      token, 
      member: { id: member._id, name: member.name, email: member.email, role: member.role }
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const member = await Member.findOne({ email });
    
    if (!member || !(await member.comparePassword(password))) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    const token = jwt.sign({ id: member._id }, process.env.JWT_SECRET);
    res.json({ 
      token, 
      member: { id: member._id, name: member.name, email: member.email, role: member.role }
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;