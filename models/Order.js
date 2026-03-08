const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const orderItemSchema = new Schema({
  bookId: { type: Schema.Types.ObjectId, ref: 'Book' },
  amount: Number,
});

const orderSchema = new Schema({
  items: [orderItemSchema],
  totalPrice: Number,
  date: { type: Date, default: Date.now },
});

const Order = mongoose.model('Order', orderSchema);

module.exports = Order;
