import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import BookCard from '../components/BookCard';
import { getMyBooks, getPopularBooks, getBookStats, deleteBook, buyBook } from '../utils/api';
import toast from 'react-hot-toast';
import './HomePage.css';

// Mock data for demo (used when no backend)
const MOCK_BOOKS = [
  { _id: '1', title: 'The Lost Kingdom', genre: 'Fantasy', price: 299, views: 450, sold: 120, rating: 4.5, reviewCount: 120, revenue: 35880, coverColor: 'linear-gradient(135deg, #6B21A8, #3b0764)', publishedAt: new Date(Date.now() - 2*24*60*60*1000) },
  { _id: '2', title: 'Beyond the Stars', genre: 'Sci-Fi', price: 199, views: 380, sold: 98, rating: 4.5, reviewCount: 98, revenue: 19502, coverColor: 'linear-gradient(135deg, #0369a1, #0c4a6e)', publishedAt: new Date(Date.now() - 5*24*60*60*1000) },
  { _id: '3', title: 'The Silent Shadow', genre: 'Mystery', price: 249, views: 210, sold: 75, rating: 4.0, reviewCount: 75, revenue: 18675, coverColor: 'linear-gradient(135deg, #374151, #111827)', publishedAt: new Date(Date.now() - 7*24*60*60*1000) },
  { _id: '4', title: 'Love in Paris', genre: 'Romance', price: 149, views: 165, sold: 60, rating: 4.0, reviewCount: 60, revenue: 8940, coverColor: 'linear-gradient(135deg, #9d174d, #500724)', publishedAt: new Date(Date.now() - 14*24*60*60*1000) },
  { _id: '5', title: 'The Last Warrior', genre: 'Adventure', price: 299, views: 40, sold: 12, rating: 0, reviewCount: 0, revenue: 3588, coverColor: 'linear-gradient(135deg, #92400e, #451a03)', publishedAt: new Date(Date.now() - 3*24*60*60*1000) },
];

const MOCK_STATS = {
  published: 12, views: 1245, sold: 320, revenue: 45230,
  publishedChange: '+2 this month', viewsChange: '+180 this month',
  soldChange: '+50 this month', revenueChange: '+12% this month'
};

const timeAgo = (date) => {
  const diff = Date.now() - new Date(date).getTime();
  const days = Math.floor(diff / 86400000);
  if (days === 0) return 'Today';
  if (days === 1) return '1 day ago';
  if (days < 7) return `${days} days ago`;
  if (days < 14) return '1 week ago';
  return `${Math.floor(days/7)} weeks ago`;
};

const StatCard = ({ icon, iconBg, label, value, change, delay }) => (
  <div className="stat-card" style={{ animationDelay: `${delay}s` }}>
    <div className="stat-icon-wrap" style={{ background: iconBg }}>
      <span>{icon}</span>
    </div>
    <div className="stat-info">
      <span className="stat-label">{label}</span>
      <span className="stat-value">{value}</span>
      <span className="stat-change">{change}</span>
    </div>
  </div>
);

const HomePage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [myBooks, setMyBooks] = useState([]);
  const [popularBooks, setPopularBooks] = useState([]);
  const [stats, setStats] = useState(MOCK_STATS);
  const [loading, setLoading] = useState(true);
  const [shelfOffset, setShelfOffset] = useState(0);
  const [showBanner, setShowBanner] = useState(true);

  const BOOKS_PER_PAGE = 5;

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [booksRes, popularRes, statsRes] = await Promise.allSettled([
        getMyBooks(),
        getPopularBooks(),
        getBookStats()
      ]);

      if (booksRes.status === 'fulfilled') {
        setMyBooks(booksRes.value.data.books?.length > 0 ? booksRes.value.data.books : MOCK_BOOKS);
      } else {
        setMyBooks(MOCK_BOOKS);
      }

      if (popularRes.status === 'fulfilled') {
        setPopularBooks(popularRes.value.data.books?.length > 0 ? popularRes.value.data.books : MOCK_BOOKS);
      } else {
        setPopularBooks(MOCK_BOOKS);
      }

      if (statsRes.status === 'fulfilled') {
        setStats(statsRes.value.data.stats || MOCK_STATS);
      }
    } catch {
      setMyBooks(MOCK_BOOKS);
      setPopularBooks(MOCK_BOOKS);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteBook = async (book) => {
    if (!window.confirm(`Delete "${book.title}"?`)) return;
    try {
      await deleteBook(book._id);
      setMyBooks(prev => prev.filter(b => b._id !== book._id));
      toast.success(`"${book.title}" deleted`);
    } catch {
      // Demo mode
      setMyBooks(prev => prev.filter(b => b._id !== book._id));
      toast.success(`"${book.title}" deleted`);
    }
  };

  const handleBuyBook = async (book) => {
    try {
      await buyBook(book._id);
      toast.success(`🎉 Purchased "${book.title}"!`);
    } catch {
      toast.success(`🎉 Purchased "${book.title}"! (Demo)`);
    }
  };

  const scrollShelf = (dir) => {
    const maxOffset = Math.max(0, myBooks.length - BOOKS_PER_PAGE);
    setShelfOffset(prev => Math.max(0, Math.min(maxOffset, prev + dir)));
  };

  const visibleBooks = myBooks.slice(shelfOffset, shelfOffset + BOOKS_PER_PAGE);
  const recentBooks = myBooks.slice(0, 4);

  return (
    <div className="home-layout">
      <Sidebar />

      <div className="home-main">
        <Navbar />

        <div className="home-content">
          {/* Hero Banner */}
          <div className="hero-banner">
            <div className="hero-text">
              <h1>Welcome back, {user?.name?.split(' ')[0] || 'John'}! 👋</h1>
              <p>Manage your books, publish new stories, and reach thousands of readers.</p>
              <div className="hero-actions">
                <button className="btn-primary" onClick={() => navigate('/publish')}>
                  ✦ Publish New Book
                </button>
                <button className="btn-outline" onClick={() => navigate('/books')}>
                  View All Books
                </button>
              </div>
            </div>
            <div className="hero-book-art">
              <div className="hero-book">
                <span>📚</span>
                <div className="hero-book-glow" />
              </div>
              {/* Sparkling particles */}
              {[...Array(8)].map((_, i) => (
                <div key={i} className="hero-particle" style={{
                  left: `${20 + Math.random() * 60}%`,
                  top: `${20 + Math.random() * 60}%`,
                  animationDelay: `${i * 0.3}s`,
                }}>✨</div>
              ))}
            </div>
          </div>

          {/* Stats Row */}
          <div className="stats-row">
            <StatCard icon="📚" iconBg="rgba(107,33,168,0.3)" label="Published Books"
              value={stats.published} change={stats.publishedChange} delay={0.1} />
            <StatCard icon="👁" iconBg="rgba(6,182,212,0.2)" label="Total Views"
              value={stats.views?.toLocaleString()} change={stats.viewsChange} delay={0.2} />
            <StatCard icon="🛒" iconBg="rgba(16,185,129,0.2)" label="Books Sold"
              value={stats.sold?.toLocaleString()} change={stats.soldChange} delay={0.3} />
            <StatCard icon="₹" iconBg="rgba(245,158,11,0.2)" label="Total Revenue"
              value={`₹ ${stats.revenue?.toLocaleString()}`} change={stats.revenueChange} delay={0.4} />
          </div>

          {/* Main grid */}
          <div className="home-grid">
            {/* Left: Shelf + Popular */}
            <div className="home-left-col">
              {/* Book Shelf */}
              <section className="section">
                <div className="section-header">
                  <h2>Your Published Books</h2>
                  <button className="see-all-btn" onClick={() => navigate('/books')}>See All</button>
                </div>

                <div className="book-shelf-container">
                  {shelfOffset > 0 && (
                    <button className="shelf-arrow left-arrow" onClick={() => scrollShelf(-1)}>←</button>
                  )}

                  <div className="book-shelf">
                    <div className="shelf-books">
                      {loading ? (
                        [...Array(5)].map((_, i) => <div key={i} className="book-skeleton" />)
                      ) : visibleBooks.length > 0 ? (
                        visibleBooks.map((book, i) => (
                          <div key={book._id} className="shelf-book-wrap" style={{ animationDelay: `${i * 0.1}s` }}>
                            <BookCard
                              book={book}
                              onView={() => navigate('/books')}
                              onEdit={() => navigate('/books')}
                              onDelete={() => handleDeleteBook(book)}
                              showActions={true}
                            />
                          </div>
                        ))
                      ) : (
                        <div className="empty-shelf">
                          <span>📭</span>
                          <p>No books yet. <button onClick={() => navigate('/publish')}>Publish your first!</button></p>
                        </div>
                      )}
                    </div>
                    <div className="shelf-plank" />
                  </div>

                  {shelfOffset + BOOKS_PER_PAGE < myBooks.length && (
                    <button className="shelf-arrow right-arrow" onClick={() => scrollShelf(1)}>→</button>
                  )}
                </div>
              </section>

              {/* Popular Books */}
              <section className="section">
                <div className="section-header">
                  <h2>Popular Books</h2>
                  <button className="see-all-btn" onClick={() => navigate('/buy')}>Browse All</button>
                </div>

                <div className="popular-books-grid">
                  {popularBooks.slice(0, 3).map(book => (
                    <div key={book._id} className="popular-book-card">
                      <div className="popular-book-cover" style={{ background: book.coverColor || 'linear-gradient(135deg,#6B21A8,#3b0764)' }}>
                        <span className="popular-cover-emoji">
                          {book.genre === 'Fantasy' ? '🏰' : book.genre === 'Sci-Fi' ? '🚀' : book.genre === 'Mystery' ? '🔍' : book.genre === 'Romance' ? '💕' : '📚'}
                        </span>
                      </div>
                      <div className="popular-book-info">
                        <h3>{book.title}</h3>
                        <p className="popular-price">₹ {book.price?.toLocaleString()}</p>
                        <div className="popular-rating">
                          {[1,2,3,4,5].map(i => (
                            <span key={i} style={{ color: i <= Math.round(book.rating || 4) ? '#f59e0b' : '#4b3e6e' }}>★</span>
                          ))}
                          <span>({book.reviewCount || 0})</span>
                        </div>
                        <button className="popular-buy-btn" onClick={() => handleBuyBook(book)}>Buy Now</button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Right: Recent + Offer */}
            <div className="home-right-col">
              {/* Recent Published */}
              <div className="recent-card">
                <h3>Recent Published</h3>
                <div className="recent-list">
                  {recentBooks.map((book, i) => (
                    <div key={book._id} className="recent-item" style={{ animationDelay: `${i * 0.1}s` }}>
                      <div className="recent-cover" style={{ background: book.coverColor || 'linear-gradient(135deg,#6B21A8,#3b0764)' }}>
                        <span>{book.genre === 'Fantasy' ? '🏰' : book.genre === 'Sci-Fi' ? '🚀' : book.genre === 'Mystery' ? '🔍' : book.genre === 'Romance' ? '💕' : '📚'}</span>
                      </div>
                      <div className="recent-info">
                        <p className="recent-title">{book.title}</p>
                        <span className="recent-genre">{book.genre}</span>
                        <span className="recent-time">{timeAgo(book.publishedAt)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Special Offer */}
              {showBanner && (
                <div className="offer-card animate-glow">
                  <button className="offer-close" onClick={() => setShowBanner(false)}>✕</button>
                  <div className="offer-icon">🎁</div>
                  <h3>Special Offer!</h3>
                  <p>Get <strong>20% off</strong> on all books this week.</p>
                  <button className="offer-btn" onClick={() => navigate('/buy')}>Buy Now</button>
                </div>
              )}

              {/* Quick Actions */}
              <div className="quick-actions-card">
                <h3>Quick Actions</h3>
                <div className="quick-actions">
                  {[
                    { icon: '➕', label: 'Publish Book', path: '/publish', color: '#6B21A8' },
                    { icon: '📖', label: 'View Books', path: '/books', color: '#0369a1' },
                    { icon: '🛒', label: 'Buy Books', path: '/buy', color: '#10b981' },
                    { icon: '👤', label: 'My Profile', path: '/profile', color: '#9d174d' },
                  ].map(action => (
                    <button key={action.path} className="quick-action-btn" onClick={() => navigate(action.path)}
                      style={{ '--action-color': action.color }}>
                      <span>{action.icon}</span>
                      <span>{action.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;