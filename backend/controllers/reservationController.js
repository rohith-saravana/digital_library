const Book = require('../models/Book');
const Member = require('../models/Member');
const Reservation = require('../models/Reservation');
const Transaction = require('../models/Transaction');

// Reserve a book
const reserveBook = async (req, res) => {
  try {
    const { bookId } = req.params;
    const userId = req.member._id;

    // Check if book exists and is available
    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }

    if (book.availableCopies <= 0) {
      return res.status(400).json({ error: 'Book not available' });
    }

    // Check if user already has this book reserved
    const existingReservation = await Reservation.findOne({
      userId,
      bookId,
      status: 'active'
    });

    if (existingReservation) {
      return res.status(400).json({ error: 'Book already reserved by you' });
    }

    // Calculate due date (14 days from now)
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 14);

    // Create reservation
    const reservation = new Reservation({
      userId,
      bookId,
      dueDate
    });
    await reservation.save();

    // Update book availability
    await Book.findByIdAndUpdate(bookId, {
      $inc: { availableCopies: -1 },
      $push: { reservedBy: { memberId: userId, reservedAt: new Date() } }
    });

    // Update member's active reservations
    await Member.findByIdAndUpdate(userId, {
      $push: {
        activeReservations: {
          bookId,
          title: book.title,
          reservedAt: new Date(),
          dueDate
        }
      }
    });

    // Create transaction record
    await new Transaction({
      memberId: userId,
      bookId,
      memberName: req.member.name,
      bookTitle: book.title,
      type: 'reserve',
      dueDate
    }).save();

    res.json({ message: 'Book reserved successfully', dueDate });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Cancel reservation
const cancelReservation = async (req, res) => {
  try {
    const { bookId } = req.params;
    const userId = req.member._id;

    // Find active reservation
    const reservation = await Reservation.findOne({
      userId,
      bookId,
      status: 'active'
    });

    if (!reservation) {
      return res.status(404).json({ error: 'No active reservation found' });
    }

    // Update reservation status
    await Reservation.findByIdAndUpdate(reservation._id, {
      status: 'cancelled',
      cancelledAt: new Date()
    });

    // Update book availability
    await Book.findByIdAndUpdate(bookId, {
      $inc: { availableCopies: 1 },
      $pull: { reservedBy: { memberId: userId } }
    });

    // Remove from member's active reservations
    await Member.findByIdAndUpdate(userId, {
      $pull: { activeReservations: { bookId } }
    });

    // Create transaction record
    const book = await Book.findById(bookId);
    await new Transaction({
      memberId: userId,
      bookId,
      memberName: req.member.name,
      bookTitle: book.title,
      type: 'cancel'
    }).save();

    res.json({ message: 'Reservation cancelled successfully' });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get user reservations
const getUserReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find({ 
      userId: req.member._id,
      status: { $in: ['active', 'overdue'] }
    })
    .populate('bookId', 'title author isbn availableCopies totalCopies imageUrl coverUrl')
    .sort({ reservedAt: -1 });

    res.json(reservations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  reserveBook,
  cancelReservation,
  getUserReservations
};