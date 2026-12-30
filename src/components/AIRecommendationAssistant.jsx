import React, { useMemo, useState } from "react";
import { Sparkles, X, Send, BookOpen, WandSparkles, ArrowRight, RefreshCw } from "lucide-react";
import BookCard from "./BookCard.jsx";

const suggestions = [
  "I want to improve my English",
  "Recommend an exciting mystery",
  "I need motivation and better habits",
  "I love fantasy and adventure"
];

function scoreBook(book, text) {
  const q=text.toLowerCase();
  const haystack=`${book.title} ${book.author} ${book.category} ${book.description}`.toLowerCase();
  const keywordGroups=[
    {terms:["english","language","vocabulary","communication","writing","study","learn"],categories:["Education","Technology"],words:["learn","language","writing","communication","education"]},
    {terms:["mystery","thriller","suspense","detective","crime","exciting"],categories:["Mystery"],words:["mystery","secret","disappearance","investigator","danger"]},
    {terms:["motivation","habit","discipline","productive","success","self improvement","focus"],categories:["Self-help","Business"],words:["habit","focus","success","personal","effectiveness","growth"]},
    {terms:["fantasy","adventure","magic","dragon","imaginary"],categories:["Fantasy"],words:["fantasy","dragon","adventure","quest","universe"]},
    {terms:["romance","love","relationship"],categories:["Romance"],words:["love","romance","heart","relationship"]},
    {terms:["history","humanity","past","civilization"],categories:["History","Biography"],words:["history","humankind","memoir","life"]},
    {terms:["science","space","universe","physics","psychology"],categories:["Science"],words:["science","universe","space","thought","reasoning"]},
    {terms:["business","entrepreneur","startup","leadership","money"],categories:["Business"],words:["business","startup","money","leader","organization"]},
    {terms:["poetry","poem"],categories:["Poetry"],words:["poetry","poetic"]},
    {terms:["adventure","journey","exploration"],categories:["Adventure","Fantasy"],words:["adventure","journey","discovery","quest"]}
  ];
  let score=0;
  keywordGroups.forEach(group=>{
    if(group.terms.some(term=>q.includes(term))){
      if(group.categories.includes(book.category))score+=6;
      group.words.forEach(word=>{if(haystack.includes(word))score+=2;});
    }
  });
  const tokens=q.split(/[^a-z0-9]+/).filter(word=>word.length>3);
  tokens.forEach(token=>{if(haystack.includes(token))score+=2;});
  if(q.includes("beginner")||q.includes("easy")) {
    if(book.pages<=320)score+=2;
  }
  if(q.includes("short")) {
    if(book.pages<=220)score+=3;
  }
  return score;
}

export default function AIRecommendationAssistant({ books, onOpen, onAdd, wishlist, onFavorite }) {
  const [open,setOpen]=useState(false);
  const [prompt,setPrompt]=useState("");
  const [submitted,setSubmitted]=useState("");
  const [asked,setAsked]=useState(false);

  const results=useMemo(()=>{
    if(!submitted)return [];
    return books.map(book=>({...book,_score:scoreBook(book,submitted)}))
      .sort((a,b)=>b._score-a._score || b.rating-a.rating)
      .slice(0,3);
  },[books,submitted]);

  const ask=value=>{
    const clean=value.trim();
    if(!clean)return;
    setPrompt(clean);setSubmitted(clean);setAsked(true);
  };

  return <>
    <button className={`ai-assistant-launcher ${open?"is-open":""}`} onClick={()=>setOpen(v=>!v)} aria-label="Open AI book assistant">
      {open?<X size={19}/>:<><Sparkles size={18}/><span>BookVerse AI</span></>}
    </button>
    {open&&<section className="ai-assistant-panel" aria-label="AI book recommendation assistant">
      <header className="ai-assistant-header">
        <span className="ai-assistant-avatar"><WandSparkles size={18}/></span>
        <div><strong>BookVerse AI</strong><small>Your personal book finder</small></div>
        <button onClick={()=>setOpen(false)} aria-label="Close assistant"><X size={17}/></button>
      </header>
      <div className="ai-assistant-body">
        <div className="ai-welcome-message"><span><Sparkles size={14}/></span><p>Hello! Tell me what you enjoy or what you want to learn. I'll find books from our bookstore for you.</p></div>
        <div className="ai-suggestion-list">{suggestions.map(item=><button key={item} onClick={()=>ask(item)}>{item}<ArrowRight size={12}/></button>)}</div>
        {asked&&<div className="ai-response">
          <div className="ai-user-message">{submitted}</div>
          <div className="ai-answer-copy"><Sparkles size={14}/><span>Here are three books you might enjoy. I matched your request with their categories and descriptions.</span></div>
          <div className="ai-result-list">
            {results.map(book=><article className="ai-result-card" key={book.id}>
              <img src={book.cover} alt={book.title}/>
              <div><strong>{book.title}</strong><small>{book.author}</small><span>{book.category} · ★ {book.rating}</span><button onClick={()=>{onOpen(book);setOpen(false);}}>View book <ArrowRight size={11}/></button></div>
            </article>)}
          </div>
          {results.length===0&&<p className="ai-no-results">No matching books yet. Try another interest or category.</p>}
          <button className="ai-try-again" onClick={()=>{setPrompt("");setSubmitted("");setAsked(false);}}><RefreshCw size={12}/> Try another request</button>
        </div>}
      </div>
      <form className="ai-assistant-input" onSubmit={e=>{e.preventDefault();ask(prompt);}}>
        <input value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder="What kind of book are you looking for?" aria-label="Describe the book you want"/>
        <button type="submit" disabled={!prompt.trim()} aria-label="Get recommendations"><Send size={16}/></button>
      </form>
      <div className="ai-assistant-disclaimer">AI-inspired recommendations · Based on our bookstore catalog</div>
    </section>}
  </>;
}
