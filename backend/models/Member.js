const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const memberSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  name: { type: String, required: true },
  role: { type: String, enum: ['member', 'admin'], default: 'member' },
  activeReservations: [{ 
    bookId: { type: mongoose.Schema.Types.ObjectId, ref: 'Book' },
    title: String,
    reservedAt: { type: Date, default: Date.now },
    dueDate: { type: Date }
  }],
  favorites: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Book' }]
}, { timestamps: true });

memberSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

memberSchema.methods.comparePassword = async function(password) {
  return bcrypt.compare(password, this.password);
};

module.exports = mongoose.model('Member', memberSchema);