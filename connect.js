require('dotenv').config();
const mongoose = require('mongoose');
mongoose.connect(process.env.DB);

const books = mongoose.Schema({
    title: String,
    comments: [String]
});

const Book = mongoose.model('Book', books);

exports.Book = Book;