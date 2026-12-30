import React from "react";
import { Heart, Star, ShoppingBag } from "lucide-react";
import { money } from "../utils/storage.js";

export default function BookCard({ book, onOpen, onAdd, isFavorite, onFavorite }) {
  return <article className="book-card">
    <div className={`book-cover-wrap cover-${book.color}`} onClick={() => onOpen(book)}>
      <img src={book.cover} alt={`Cover artwork for ${book.title}`} loading="lazy"/>
      {book.badge && <span className="book-badge">{book.badge}</span>}
      <button className={`favorite-button ${isFavorite ? "is-favorite" : ""}`} onClick={e => {e.stopPropagation(); onFavorite(book.id);}} aria-label={isFavorite ? "Remove from wishlist" : "Add to wishlist"}><Heart size={17} fill={isFavorite ? "currentColor" : "none"}/></button>
    </div>
    <div className="book-card-info">
      <span className="book-category">{book.category}</span>
      <button className="book-card-title" onClick={() => onOpen(book)}>{book.title}</button>
      <span className="book-author">by {book.author}</span>
      <div className="book-rating"><Star size={13} fill="#d9a441" color="#d9a441"/><strong>{book.rating}</strong><span>({book.reviews.toLocaleString()})</span></div>
      <div className="book-card-bottom"><div><strong>{money(book.price)}</strong>{book.oldPrice && <del>{money(book.oldPrice)}</del>}</div><button className="quick-add" onClick={() => onAdd(book)} disabled={book.stock < 1} aria-label="Add to cart"><ShoppingBag size={16}/></button></div>
    </div>
  </article>;
}
