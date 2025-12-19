const mongoose = require('mongoose');

const reservationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'Member', required: true },
  bookId: { type: mongoose.Schema.Types.ObjectId, ref: 'Book', required: true },
  reservedAt: { type: Date, default: Date.now },
  dueDate: { type: Date, required: true },
  status: { 
    type: String, 
    enum: ['active', 'returned', 'cancelled', 'overdue'], 
    default: 'active' 
  },
  returnedAt: Date,
  cancelledAt: Date
}, { timestamps: true });

reservationSchema.index({ userId: 1, status: 1 });
reservationSchema.index({ bookId: 1, status: 1 });
reservationSchema.index({ dueDate: 1, status: 1 });

// Prevent duplicate active reservations
reservationSchema.index(
  { userId: 1, bookId: 1, status: 1 }, 
  { unique: true, partialFilterExpression: { status: 'active' } }
);

module.exports = mongoose.model('Reservation', reservationSchema);