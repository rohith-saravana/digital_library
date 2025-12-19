const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true, index: true },
  author: { type: String, required: true, index: true },
  isbn: { type: String, required: true, unique: true },
  category: { type: String, required: true, index: true },
  totalCopies: { type: Number, required: true, min: 1 },
  availableCopies: { type: Number, required: true, min: 0 },
  description: String,
  publishedYear: { type: Number, index: true },
  imageUrl: { type: String, default: null },
  coverUrl: { type: String, default: null },
  reservedBy: [{ 
    memberId: { type: mongoose.Schema.Types.ObjectId, ref: 'Member' },
    reservedAt: { type: Date, default: Date.now }
  }]
}, { timestamps: true });

bookSchema.index({ title: 'text', author: 'text', category: 'text' });

module.exports = mongoose.model('Book', bookSchema);