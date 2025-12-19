const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  memberId: { type: mongoose.Schema.Types.ObjectId, ref: 'Member', required: true },
  bookId: { type: mongoose.Schema.Types.ObjectId, ref: 'Book', required: true },
  memberName: { type: String, required: true },
  bookTitle: { type: String, required: true },
  type: { type: String, enum: ['reserve', 'return', 'cancel', 'unreserve'], required: true },
  status: { type: String, enum: ['active', 'completed', 'cancelled'], default: 'active' },
  dueDate: Date,
  returnedAt: Date
}, { timestamps: true });

transactionSchema.index({ memberId: 1, status: 1 });
transactionSchema.index({ bookId: 1, status: 1 });

module.exports = mongoose.model('Transaction', transactionSchema);