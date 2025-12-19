const express = require('express');
const Member = require('../models/Member');
const Book = require('../models/Book');
const Transaction = require('../models/Transaction');
const { auth, adminAuth } = require('../middleware/auth');
const router = express.Router();

router.get('/profile', auth, async (req, res) => {
  res.json({
    id: req.member._id,
    name: req.member.name,
    email: req.member.email,
    role: req.member.role,
    activeReservations: req.member.activeReservations
  });
});

router.get('/transactions', auth, async (req, res) => {
  try {
    const transactions = await Transaction.find({ memberId: req.member._id })
      .sort({ createdAt: -1 });
    res.json(transactions);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.get('/', auth, adminAuth, async (req, res) => {
  try {
    const members = await Member.find().select('-password');
    res.json(members);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.post('/favorites/:bookId', auth, async (req, res) => {
  try {
    const member = await Member.findById(req.member._id);
    if (member.favorites.includes(req.params.bookId)) {
      return res.status(400).json({ error: 'Already in favorites' });
    }
    member.favorites.push(req.params.bookId);
    await member.save();
    res.json({ message: 'Added to favorites' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.delete('/favorites/:bookId', auth, async (req, res) => {
  try {
    await Member.findByIdAndUpdate(req.member._id, {
      $pull: { favorites: req.params.bookId }
    });
    res.json({ message: 'Removed from favorites' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.get('/favorites', auth, async (req, res) => {
  try {
    const member = await Member.findById(req.member._id).populate('favorites');
    res.json(member.favorites);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.get('/reserved', auth, async (req, res) => {
  try {
    const member = await Member.findById(req.member._id).populate('activeReservations.bookId');
    const reservedBooks = member.activeReservations.map(res => res.bookId).filter(Boolean);
    res.json(reservedBooks);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;