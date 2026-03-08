const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  publishingYear: {
    type: String,
    required: true,
  },
  genres: {
    type: [String],
    required: true,
  },
  authors: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Author',
    required: true,
  }],
  quantity: {
    type: Number,
    default: 0,
  },
  price: {
    type: [Number],
    required: true,
  },
});

const Book = mongoose.model('Book', bookSchema);

module.exports = Book;
