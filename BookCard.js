import React from 'react';
import './BookCard.css';

const GENRE_COLORS = {
  'Fantasy': 'linear-gradient(135deg, #6B21A8, #3b0764)',
  'Sci-Fi': 'linear-gradient(135deg, #0369a1, #0c4a6e)',
  'Mystery': 'linear-gradient(135deg, #374151, #111827)',
  'Romance': 'linear-gradient(135deg, #9d174d, #500724)',
  'Thriller': 'linear-gradient(135deg, #1e3a5f, #0f172a)',
  'Horror': 'linear-gradient(135deg, #450a0a, #1a0000)',
  'Adventure': 'linear-gradient(135deg, #92400e, #451a03)',
  'default': 'linear-gradient(135deg, #4c1d95, #2e1065)',
};

const genreEmojis = {
  'Fantasy': '🏰', 'Sci-Fi': '🚀', 'Mystery': '🔍', 'Romance': '💕',
  'Thriller': '😱', 'Horror': '👻', 'Adventure': '⚔️', 'Biography': '📝',
  'Non-Fiction': '📊', 'default': '📚'
};

const StarRating = ({ rating }) => {
  return (
    <span className="star-rating">
      {[1,2,3,4,5].map(i => (
        <span key={i} style={{ color: i <= Math.round(rating) ? '#f59e0b' : '#4b3e6e' }}>★</span>
      ))}
    </span>
  );
};

const BookCard = ({ book, onView, onEdit, onDelete, onBuy, showActions = true, showBuy = false, compact = false }) => {
  const bgGradient = GENRE_COLORS[book.genre] || GENRE_COLORS.default;
  const emoji = genreEmojis[book.genre] || genreEmojis.default;

  return (
    <div className={`book-card ${compact ? 'compact' : ''}`}>
      {/* Cover */}
      <div className="book-cover-wrap" style={{ background: book.coverColor || bgGradient }}>
        <div className="book-spine" />
        <div className="book-cover-content">
          <div className="book-cover-emoji">{emoji}</div>
          <div className="book-cover-title">{book.title}</div>
        </div>
        <div className="book-cover-shine" />
        <div className="book-genre-tag">{book.genre}</div>
      </div>

      {/* Info */}
      <div className="book-info">
        <h3 className="book-title">{book.title}</h3>
        <p className="book-price">₹ {book.price?.toLocaleString()}</p>

        {book.rating > 0 && (
          <div className="book-rating">
            <StarRating rating={book.rating} />
            <span>({book.reviewCount})</span>
          </div>
        )}

        {/* Actions */}
        {showActions && (
          <div className="book-actions">
            {onView && (
              <button className="action-btn view-btn" onClick={() => onView(book)} title="View">👁</button>
            )}
            {onEdit && (
              <button className="action-btn edit-btn" onClick={() => onEdit(book)} title="Edit">✏️</button>
            )}
            {onDelete && (
              <button className="action-btn delete-btn" onClick={() => onDelete(book)} title="Delete">🗑</button>
            )}
          </div>
        )}

        {showBuy && onBuy && (
          <button className="buy-btn" onClick={() => onBuy(book)}>Buy Now</button>
        )}
      </div>
    </div>
  );
};

export default BookCard;
export { StarRating, GENRE_COLORS, genreEmojis };