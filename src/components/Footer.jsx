import React from "react";
import { BookOpen, Instagram, Facebook, Mail } from "lucide-react";

export default function Footer({ setPage }) {
  return <footer className="site-footer">
    <div className="footer-main">
      <div className="footer-brand"><button className="brand footer-logo" onClick={() => setPage("Home")}><span className="brand-mark"><BookOpen size={21}/></span><span>book<span>verse</span><small>STORIES WORTH KEEPING</small></span></button><p>A little corner of the internet for people who love getting lost in a good book.</p><div className="social-links"><Instagram/><Facebook/><Mail/></div></div>
      <div><strong>Explore</strong><button onClick={() => setPage("Shop")}>All books</button><button onClick={() => setPage("Shop")}>Bestsellers</button><button onClick={() => setPage("Shop")}>New arrivals</button></div>
      <div><strong>Customer care</strong><button onClick={() => setPage("Account")}>My account</button><button onClick={() => setPage("Orders")}>Order history</button><button onClick={() => setPage("About")}>About BookVerse</button></div>
      <div className="newsletter"><strong>Letters from our shelves</strong><p>Get reading recommendations and new arrivals in your inbox.</p><form onSubmit={e => {e.preventDefault(); alert("Thank you for subscribing to BookVerse!");}}><input type="email" required placeholder="Your email address"/><button aria-label="Subscribe">→</button></form><small>Demo subscription · No email is sent.</small></div>
    </div>
    <div className="footer-bottom"><span>© 2026 BookVerse. Made for curious minds.</span><span>Frontend university project · Demo store</span></div>
  </footer>;
}
