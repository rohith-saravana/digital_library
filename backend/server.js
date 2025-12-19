require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Ensure JWT_SECRET is set
if (!process.env.JWT_SECRET) {
  process.env.JWT_SECRET = 'fallback-secret-key-change-in-production';
}

const app = express();

app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? ['https://digital-library-frontend.onrender.com']
    : ['http://localhost:3000'],
  credentials: true
}));
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// Temporary helper route to set auth token in the browser and redirect to frontend.
app.get('/set-token', (req, res) => {
  const token = req.query.token || '';
  res.send(`<!doctype html><html><head><meta charset="utf-8"></head><body><script>try{localStorage.setItem('token', ${JSON.stringify(token)});location.href='http://localhost:3000/';}catch(e){document.body.innerText='Failed to set token: '+e}</script></body></html>`);
});

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/books', require('./routes/books'));
app.use('/api/members', require('./routes/members'));
app.use('/api/reservations', require('./routes/reservations'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));