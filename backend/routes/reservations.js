const express = require('express');
const { auth } = require('../middleware/auth');
const { reserveBook, cancelReservation, getUserReservations } = require('../controllers/reservationController');
const router = express.Router();

// Reserve a book
router.post('/reserve/:bookId', auth, reserveBook);

// Cancel reservation
router.delete('/cancel/:bookId', auth, cancelReservation);

// Get user reservations
router.get('/my-reservations', auth, getUserReservations);

module.exports = router;