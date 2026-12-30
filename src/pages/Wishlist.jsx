import React from "react";
import { Heart, ArrowRight } from "lucide-react";
import BookCard from "../components/BookCard.jsx";

export default function Wishlist({ books, wishlist, onOpen, onAdd, onFavorite, setPage }) {
  const saved=books.filter(b=>wishlist.includes(b.id));
  return <main className="inner-page"><div className="page-heading"><div><span className="eyebrow">YOUR PERSONAL BOOKSHELF</span><h1>Wishlist</h1><p>Keep the books you love close by.</p></div><Heart size={42} className="page-heading-icon"/></div>
    {saved.length===0?<div className="empty-state"><Heart size={40}/><h2>Your wishlist is waiting for a story.</h2><p>Tap the heart on any book to save it here.</p><button className="primary-button" onClick={()=>setPage("Shop")}>Discover books <ArrowRight size={15}/></button></div>:<div className="book-grid">{saved.map(b=><BookCard key={b.id} book={b} onOpen={onOpen} onAdd={onAdd} isFavorite={true} onFavorite={onFavorite}/>)}</div>}
  </main>;
}
