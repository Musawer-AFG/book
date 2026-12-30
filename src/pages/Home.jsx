import React from "react";
import { ArrowRight, ArrowUpRight, BookOpen, Truck, ShieldCheck, Headphones, Sparkles } from "lucide-react";
import BookCard from "../components/BookCard.jsx";

export default function Home({ books, onOpen, onAdd, wishlist, onFavorite, setPage }) {
  const featured = books[0];
  return <main>
    <section className="hero-section">
      <div className="hero-copy"><span className="eyebrow"><Sparkles size={13}/> YOUR NEXT CHAPTER STARTS HERE</span><h1>Find a book.<br/><em>Find yourself.</em></h1><p>Thoughtfully picked stories, fresh perspectives and timeless favorites. Your next great read is waiting.</p><div className="hero-actions"><button className="primary-button" onClick={() => setPage("Shop")}>Explore the collection <ArrowRight size={16}/></button><button className="text-button" onClick={() => setPage("About")}>Our story <ArrowUpRight size={15}/></button></div><div className="hero-proof"><div className="proof-avatars"><span>SM</span><span>AK</span><span>LN</span><span>+</span></div><div><strong>Loved by readers everywhere</strong><small>Join our growing reading community</small></div></div></div>
      <div className="hero-art"><div className="hero-circle circle-one"/><div className="hero-circle circle-two"/><div className="hero-book hero-book-back"><img src={books[1]?.cover} alt="Book cover"/></div><div className="hero-book hero-book-front"><img src={featured?.cover} alt="Featured book cover"/></div><div className="hero-note note-top">A good book is<br/>a good friend. ✦</div><div className="hero-note note-bottom"><span>✧</span> Take a moment<br/>for yourself</div></div>
    </section>
    <section className="benefit-strip"><div><span><Truck/></span><p><strong>Free delivery</strong><small>On orders over $50</small></p></div><div><span><ShieldCheck/></span><p><strong>Secure checkout</strong><small>Your details stay safe</small></p></div><div><span><Headphones/></span><p><strong>Reader support</strong><small>Here when you need us</small></p></div><div><span><BookOpen/></span><p><strong>Curated collection</strong><small>Books worth your time</small></p></div></section>
    <section className="home-section">
      <div className="section-heading"><div><span className="eyebrow">THE BOOKS EVERYONE IS TALKING ABOUT</span><h2>Reader favorites</h2><p>Stories and ideas our readers can't stop recommending.</p></div><button className="section-link" onClick={() => setPage("Shop")}>View all books <ArrowUpRight size={16}/></button></div>
      <div className="book-grid">{books.slice(0,4).map(b=><BookCard key={b.id} book={b} onOpen={onOpen} onAdd={onAdd} isFavorite={wishlist.includes(b.id)} onFavorite={onFavorite}/>)}</div>
    </section>
    <section className="quote-banner"><span>“</span><div><p>A room without books is like a body without a soul.</p><small>— Marcus Tullius Cicero</small></div><BookOpen size={54}/></section>
    <section className="home-section new-arrivals-section"><div className="section-heading"><div><span className="eyebrow">FRESH OFF THE SHELF</span><h2>More to discover</h2><p>Find your next favorite among our latest picks.</p></div><button className="section-link" onClick={() => setPage("Shop")}>Browse collection <ArrowUpRight size={16}/></button></div><div className="book-grid">{books.slice(4,8).map(b=><BookCard key={b.id} book={b} onOpen={onOpen} onAdd={onAdd} isFavorite={wishlist.includes(b.id)} onFavorite={onFavorite}/>)}</div></section>
    <section className="newsletter-banner"><div><span className="eyebrow">A NOTE FROM BOOKVERSE</span><h2>Make room for a little more wonder.</h2><p>Discover books that challenge your thinking, warm your heart and stay with you.</p></div><button className="light-button" onClick={() => setPage("Shop")}>Find your next read <ArrowRight size={16}/></button></section>
  </main>;
}
