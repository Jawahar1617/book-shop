const express = require('express');
const router = express.Router();
const Book = require('../models/Book');
const { protect } = require('../middleware/auth');

// @route   GET /api/books/my-books
router.get('/my-books', protect, async (req, res) => {
  try {
    const books = await Book.find({ author: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, books });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   GET /api/books/popular
router.get('/popular', async (req, res) => {
  try {
    const books = await Book.find({ isPublished: true })
      .sort({ sold: -1, rating: -1 })
      .limit(6);
    res.json({ success: true, books });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   GET /api/books/stats
router.get('/stats', protect, async (req, res) => {
  try {
    const books = await Book.find({ author: req.user._id });
    
    const totalPublished = books.length;
    const totalViews = books.reduce((sum, b) => sum + b.views, 0);
    const totalSold = books.reduce((sum, b) => sum + b.sold, 0);
    const totalRevenue = books.reduce((sum, b) => sum + b.revenue, 0);

    // Calculate this month stats (mock for demo - in production track monthly)
    res.json({
      success: true,
      stats: {
        published: totalPublished,
        views: totalViews,
        sold: totalSold,
        revenue: totalRevenue,
        publishedChange: '+2 this month',
        viewsChange: '+180 this month',
        soldChange: '+50 this month',
        revenueChange: '+12% this month'
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   GET /api/books/:id
router.get('/:id', async (req, res) => {
  try {
    const book = await Book.findById(req.params.id).populate('author', 'name avatar');
    if (!book) return res.status(404).json({ success: false, message: 'Book not found' });
    book.views += 1;
    await book.save();
    res.json({ success: true, book });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   POST /api/books
router.post('/', protect, async (req, res) => {
  try {
    const { title, genre, description, price, coverColor } = req.body;

    const book = await Book.create({
      title,
      author: req.user._id,
      authorName: req.user.name,
      genre,
      description,
      price,
      coverColor: coverColor || '#6B21A8'
    });

    res.status(201).json({ success: true, message: 'Book published successfully!', book });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
});

// @route   PUT /api/books/:id
router.put('/:id', protect, async (req, res) => {
  try {
    let book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ success: false, message: 'Book not found' });
    if (book.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    res.json({ success: true, message: 'Book updated successfully', book });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   DELETE /api/books/:id
router.delete('/:id', protect, async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ success: false, message: 'Book not found' });
    if (book.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }
    await Book.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Book deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   POST /api/books/:id/buy
router.post('/:id/buy', protect, async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ success: false, message: 'Book not found' });
    
    book.sold += 1;
    book.revenue += book.price;
    await book.save();

    res.json({ success: true, message: `Successfully purchased "${book.title}"!`, book });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;