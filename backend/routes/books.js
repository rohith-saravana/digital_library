const express = require('express');
const multer = require('multer');
const path = require('path');
const Book = require('../models/Book');
const Transaction = require('../models/Transaction');
const { auth, adminAuth } = require('../middleware/auth');
const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage, fileFilter: (req, file, cb) => {
  cb(null, file.mimetype.startsWith('image/'));
}});

router.get('/search', async (req, res) => {
  try {
    const { q, category, author, page = 1, limit = 100, sort = 'newest' } = req.query;
    const query = {};
    
    if (q) query.$text = { $search: q };
    if (category) query.category = new RegExp(category, 'i');
    if (author) query.author = new RegExp(author, 'i');
    
    let sortOption = { createdAt: -1 };
    if (sort === 'az') sortOption = { title: 1 };
    else if (sort === 'newest') sortOption = { publishedYear: -1 };
    else if (sort === 'popular') sortOption = { reservedBy: -1, createdAt: -1 };
    
    const books = await Book.find(query)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort(sortOption);
      
    const total = await Book.countDocuments(query);
    res.json({ books, total, pages: Math.ceil(total / limit) });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ error: 'Book not found' });
    res.json(book);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.post('/reserve/:id', auth, async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book || book.availableCopies === 0) {
      return res.status(400).json({ error: 'Book not available' });
    }
    
    if (book.reservedBy.some(r => r.memberId.toString() === req.member._id.toString())) {
      return res.status(400).json({ error: 'Already reserved' });
    }
    
    await Book.findByIdAndUpdate(req.params.id, {
      $inc: { availableCopies: -1 },
      $push: { reservedBy: { memberId: req.member._id } }
    });
    
    const dueDate = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000);
    await req.member.updateOne({
      $push: { activeReservations: { bookId: book._id, title: book.title, dueDate } }
    });
    
    await new Transaction({
      memberId: req.member._id,
      bookId: book._id,
      memberName: req.member.name,
      bookTitle: book.title,
      type: 'reserve',
      dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000)
    }).save();
    
    res.json({ message: 'Book reserved successfully' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.delete('/unreserve/:id', auth, async (req, res) => {
  try {
    await Book.findByIdAndUpdate(req.params.id, {
      $inc: { availableCopies: 1 },
      $pull: { reservedBy: { memberId: req.member._id } }
    });
    
    await req.member.updateOne({
      $pull: { activeReservations: { bookId: req.params.id } }
    });
    
    await new Transaction({
      memberId: req.member._id,
      bookId: req.params.id,
      memberName: req.member.name,
      bookTitle: (await Book.findById(req.params.id)).title,
      type: 'unreserve'
    }).save();
    
    res.json({ message: 'Book unreserved successfully' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.post('/', auth, adminAuth, upload.single('image'), async (req, res) => {
  try {
    const bookData = { ...req.body, availableCopies: req.body.totalCopies };
    if (req.file) bookData.imageUrl = `/uploads/${req.file.filename}`;
    const book = new Book(bookData);
    await book.save();
    res.status(201).json(book);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.put('/:id/image', auth, adminAuth, upload.single('image'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No image provided' });
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      { imageUrl: `/uploads/${req.file.filename}` },
      { new: true }
    );
    if (!book) return res.status(404).json({ error: 'Book not found' });
    res.json(book);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.put('/:id/cover-url', auth, adminAuth, async (req, res) => {
  try {
    const { coverUrl } = req.body;
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      { coverUrl },
      { new: true }
    );
    if (!book) return res.status(404).json({ error: 'Book not found' });
    res.json(book);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;