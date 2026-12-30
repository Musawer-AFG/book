import React, { useState } from "react";
import { Search, ShoppingBag, Heart, Menu, X, Sun, Moon, BookOpen, Languages, ShieldCheck } from "lucide-react";

export default function Header({ page, setPage, cartCount, wishlistCount, query, setQuery, dark, setDark, language, setLanguage, currentUser }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const go = (name) => { setPage(name); setMenuOpen(false); };
  return <header className="site-header">
    <div className="header-inner">
      <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
      <button className="brand" onClick={() => go("Home")}><span className="brand-mark"><BookOpen size={21}/></span><span>book<span>verse</span><small>STORIES WORTH KEEPING</small></span></button>
      <nav className={`main-nav ${menuOpen ? "nav-open" : ""}`}>
        <button className={page === "Home" ? "nav-active" : ""} onClick={() => go("Home")}>Home</button>
        <button className={["Shop","Book details"].includes(page) ? "nav-active" : ""} onClick={() => go("Shop")}>Browse books</button>
        <button className={page === "About" ? "nav-active" : ""} onClick={() => go("About")}>Our story</button>
      </nav>
      <div className="header-tools">
        <label className="header-search"><Search size={17}/><input value={query} onChange={e => {setQuery(e.target.value); if(e.target.value) setPage("Shop");}} placeholder="Search books..."/><kbd>⌘ K</kbd></label>
        <label className="language-control" title="Language"><Languages size={16}/><select value={language} onChange={e=>setLanguage(e.target.value)} aria-label="Language"><option value="en">EN</option><option value="fa">دری</option><option value="ps">پښتو</option></select></label>
        <button className="header-icon theme-toggle" onClick={() => setDark(!dark)} title="Toggle theme">{dark ? <Sun size={19}/> : <Moon size={19}/>}</button>
        <button className="header-icon" onClick={() => go("Wishlist")} title="Wishlist"><Heart size={19}/>{wishlistCount > 0 && <i>{wishlistCount}</i>}</button>
        <button className="header-icon cart-header" onClick={() => go("Cart")} title="Shopping cart"><ShoppingBag size={19}/>{cartCount > 0 && <i>{cartCount}</i>}</button>
        <button className="admin-shortcut" onClick={() => go("Admin")} title="Admin dashboard"><ShieldCheck size={16}/><span>Admin</span></button>
        <button className="account-button" onClick={() => go("Account")}><span className="account-avatar">{currentUser?currentUser.name.split(" ").map(x=>x[0]).join("").slice(0,2).toUpperCase():"AR"}</span><span>{currentUser?currentUser.name.split(" ")[0]:"Account"}</span></button>
      </div>
    </div>
  </header>;
}
