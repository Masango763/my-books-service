import { Router } from 'express';
import { getDb } from './db/connect.js';
import { ObjectId } from 'mongodb';
import { createBook, updateBook, deleteBook } from './controllers/books.js';
import {
  getAllAuthors,
  getAuthorById,
  createAuthor,
  updateAuthor,
  deleteAuthor,
} from './controllers/authors.js';

const router = Router();

// Root route JSON message
router.get('/', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Welcome to the Books and Authors API',
    documentation: 'https://my-books-service.onrender.com/api-docs',
  });
});

// ==================== BOOKS ROUTES ====================
router.get('/books', async (req, res) => {
  try {
    const db = getDb();
    const books = await db.collection('books').find().toArray();
    res.setHeader('Content-Type', 'application/json');
    res.status(200).json(books);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/books/:id', async (req, res) => {
  try {
    const db = getDb();
    const bookId = new ObjectId(req.params.id);
    const book = await db.collection('books').findOne({ _id: bookId });
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }
    res.setHeader('Content-Type', 'application/json');
    res.status(200).json(book);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/books', createBook);
router.put('/books/:id', updateBook);
router.delete('/books/:id', deleteBook);

// ==================== AUTHORS ROUTES ====================
router.get('/authors', getAllAuthors);
router.get('/authors/:id', getAuthorById);
router.post('/authors', createAuthor);
router.put('/authors/:id', updateAuthor);
router.delete('/authors/:id', deleteAuthor);

export default router;
