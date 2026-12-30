import React, { useMemo, useState } from "react";
import { Search, SlidersHorizontal, LayoutGrid, List, BookOpen, X } from "lucide-react";
import BookCard from "../components/BookCard.jsx";
import { categories } from "../data.js";

export default function Shop({ books, query, onOpen, onAdd, wishlist, onFavorite }) {
  const [category,setCategory] = useState("All books");
  const [sort,setSort] = useState("Featured");
  const [maxPrice,setMaxPrice] = useState(50);
  const [layout,setLayout] = useState("grid");
  const [showFilters,setShowFilters] = useState(false);
  const filtered = useMemo(() => {
    let result = books.filter(b => (category === "All books" || b.category === category) && b.price <= maxPrice && `${b.title} ${b.author} ${b.category}`.toLowerCase().includes(query.toLowerCase()));
    if(sort === "Price: low to high") result = [...result].sort((a,b)=>a.price-b.price);
    if(sort === "Price: high to low") result = [...result].sort((a,b)=>b.price-a.price);
    if(sort === "Top rated") result = [...result].sort((a,b)=>b.rating-a.rating);
    if(sort === "Title: A to Z") result = [...result].sort((a,b)=>a.title.localeCompare(b.title));
    return result;
  },[books,category,maxPrice,query,sort]);
  return <main className="inner-page">
    <div className="shop-hero"><div><span className="eyebrow">THE BOOKVERSE COLLECTION</span><h1>Books for every <em>kind of curious.</em></h1><p>From page-turning fiction to ideas that change how you see the world.</p></div><div className="shop-hero-icon"><BookOpen size={55}/></div></div>
    <div className="shop-toolbar"><div className="shop-title"><span className="eyebrow">FIND YOUR NEXT READ</span><h2>Explore all books</h2></div><div className="shop-controls"><button className="filter-toggle" onClick={()=>setShowFilters(!showFilters)}><SlidersHorizontal size={16}/> Filters</button><label className="sort-control">Sort by <select value={sort} onChange={e=>setSort(e.target.value)}><option>Featured</option><option>Top rated</option><option>Price: low to high</option><option>Price: high to low</option><option>Title: A to Z</option></select></label><div className="view-toggle"><button className={layout==="grid"?"active":""} onClick={()=>setLayout("grid")}><LayoutGrid size={16}/></button><button className={layout==="list"?"active":""} onClick={()=>setLayout("list")}><List size={16}/></button></div></div></div>
    <div className="shop-layout">
      <aside className={`filter-sidebar ${showFilters?"filters-open":""}`}><div className="filter-heading"><strong>Filters</strong><button onClick={()=>{setCategory("All books");setMaxPrice(50);}} className="clear-filter">Clear all</button><button className="close-filter" onClick={()=>setShowFilters(false)}><X/></button></div><div className="filter-group"><strong>Categories</strong>{categories.map(c=><button key={c} className={`category-option ${category===c?"chosen":""}`} onClick={()=>setCategory(c)}><span>{c}</span>{category===c&&<i/>}</button>)}</div><div className="filter-group"><div className="price-heading"><strong>Maximum price</strong><span>${maxPrice}</span></div><input className="price-range" type="range" min="10" max="50" step="1" value={maxPrice} onChange={e=>setMaxPrice(Number(e.target.value))}/><div className="range-labels"><span>$10</span><span>$50</span></div></div><div className="filter-note"><BookOpen size={18}/><p>Good books make good company. Take your time browsing.</p></div></aside>
      <section className="shop-results"><div className="results-summary"><strong>{filtered.length} books</strong><span>{query ? `matching “${query}”` : category==="All books"?"Across every shelf":`in ${category}`}</span></div><div className={`book-grid ${layout==="list"?"list-view":""}`}>{filtered.map(b=><BookCard key={b.id} book={b} onOpen={onOpen} onAdd={onAdd} isFavorite={wishlist.includes(b.id)} onFavorite={onFavorite}/>)}</div>{filtered.length===0&&<div className="empty-state"><Search size={32}/><h3>No books found</h3><p>Try another title, author or category, or clear your filters.</p><button className="primary-button" onClick={()=>{setCategory("All books");setMaxPrice(50);}}>Clear filters</button></div>}</section>
    </div>
  </main>;
}
