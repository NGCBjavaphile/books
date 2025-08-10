const express = require('express');
const { validateBook, validateBookUpdate } = require('../middleware/validation');

const router = express.Router();


let books = [
  { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald", year: 1925 },
  { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee", year: 1960 },
  { id: 3, title: "1984", author: "George Orwell", year: 1949 }
];

let nextId = 4; 


router.get('/books', (req, res) => {
  try {
    res.json({
      success: true,
      count: books.length,
      data: books
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: 'Failed to fetch books' 
    });
  }
});


router.get('/books/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const book = books.find(b => b.id === id);
    
    if (!book) {
      return res.status(404).json({
        success: false,
        error: 'Book not found'
      });
    }
    
    res.json({
      success: true,
      data: book
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch book'
    });
  }
});


router.post('/books', validateBook, (req, res) => {
  try {
    const { title, author, year } = req.body;
    
    const newBook = {
      id: nextId++,
      title,
      author,
      year: year || new Date().getFullYear()
    };
    
    books.push(newBook);
    
    res.status(201).json({
      success: true,
      message: 'Book created successfully',
      data: newBook
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to create book'
    });
  }
});


router.put('/books/:id', validateBookUpdate, (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const bookIndex = books.findIndex(b => b.id === id);
    
    if (bookIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Book not found'
      });
    }
    
    const { title, author, year } = req.body;
    
    
    if (title) books[bookIndex].title = title;
    if (author) books[bookIndex].author = author;
    if (year) books[bookIndex].year = year;
    
    res.json({
      success: true,
      message: 'Book updated successfully',
      data: books[bookIndex]
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to update book'
    });
  }
});


router.delete('/books/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const bookIndex = books.findIndex(b => b.id === id);
    
    if (bookIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Book not found'
      });
    }
    
    const deletedBook = books.splice(bookIndex, 1)[0];
    
    res.json({
      success: true,
      message: 'Book deleted successfully',
      data: deletedBook
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to delete book'
    });
  }
});

module.exports = router;