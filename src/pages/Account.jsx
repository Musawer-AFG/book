import React, { useState } from "react";
import { UserRound, Mail, MapPin, Package, Heart, Settings, ArrowRight, LockKeyhole, UserPlus, LogIn, LogOut, Phone } from "lucide-react";

export default function Account({ setPage, wishlistCount, orders, currentUser, onRegister, onLogin, onLogout, notify }) {
  const [mode,setMode]=useState("login");
  const [form,setForm]=useState({name:"",email:"",password:"",confirmPassword:"",phone:"",city:"Kabul"});
  const [error,setError]=useState("");
  const update=e=>setForm({...form,[e.target.name]:e.target.value});
  const submit=e=>{
    e.preventDefault();setError("");
    if(mode==="register"){
      if(form.password.length<6){setError("Password must contain at least 6 characters.");return;}
      if(form.password!==form.confirmPassword){setError("Passwords do not match.");return;}
      const ok=onRegister(form);if(ok)setForm({name:"",email:"",password:"",confirmPassword:"",phone:"",city:"Kabul"});
    }else onLogin(form);
  };

  if(!currentUser)return <main className="inner-page customer-auth-page">
    <section className="customer-auth-card">
      <div className="customer-auth-icon">{mode==="login"?<LogIn/>:<UserPlus/>}</div>
      <span className="eyebrow">YOUR BOOKVERSE SPACE</span>
      <h1>{mode==="login"?"Welcome back":"Create your account"}</h1>
      <p>{mode==="login"?"Sign in to manage your orders and continue reading.":"Join BookVerse to shop, save books and track your orders."}</p>
      <div className="customer-auth-tabs"><button className={mode==="login"?"active":""} onClick={()=>{setMode("login");setError("");}}>Sign in</button><button className={mode==="register"?"active":""} onClick={()=>{setMode("register");setError("");}}>Create account</button></div>
      <form onSubmit={submit}>
        {mode==="register"&&<label>Full name<input name="name" value={form.name} onChange={update} placeholder="Your full name" required/></label>}
        <label>Email address<input name="email" type="email" autoComplete="email" value={form.email} onChange={update} placeholder="you@example.com" required/></label>
        {mode==="register"&&<div className="customer-auth-two"><label>Phone number<input name="phone" value={form.phone} onChange={update} placeholder="+93 ..."/></label><label>City<input name="city" value={form.city} onChange={update} placeholder="Kabul"/></label></div>}
        <label>Password<input name="password" type="password" autoComplete={mode==="login"?"current-password":"new-password"} value={form.password} onChange={update} placeholder="At least 6 characters" required/></label>
        {mode==="register"&&<label>Confirm password<input name="confirmPassword" type="password" value={form.confirmPassword} onChange={update} placeholder="Enter password again" required/></label>}
        {error&&<div className="admin-login-error">{error}</div>}
        <button className="primary-button customer-auth-submit" type="submit">{mode==="login"?"Sign in":"Create customer account"} <ArrowRight size={15}/></button>
      </form>
      <small className="customer-auth-footnote">University project demo · Customer data is saved in this browser.</small>
    </section>
  </main>;

  return <main className="inner-page account-page"><div className="account-hero"><div className="account-big-avatar">{currentUser.name.split(" ").map(x=>x[0]).join("").slice(0,2).toUpperCase()}</div><span className="eyebrow">YOUR BOOKVERSE SPACE</span><h1>Welcome, {currentUser.name}</h1><p>Your reading journey, all in one place.</p><span className="demo-account-tag">CUSTOMER ACCOUNT</span></div><div className="account-info-grid"><div className="content-card"><Mail/><small>Email address</small><strong>{currentUser.email}</strong></div><div className="content-card"><Phone/><small>Phone number</small><strong>{currentUser.phone||"Not provided"}</strong></div><div className="content-card"><MapPin/><small>Location</small><strong>{currentUser.city||"Not provided"}</strong></div></div><div className="account-links"><button onClick={()=>setPage("Orders")}><Package/><span><strong>My orders</strong><small>{orders.length} order records</small></span><ArrowRight/></button><button onClick={()=>setPage("Wishlist")}><Heart/><span><strong>My wishlist</strong><small>{wishlistCount} saved books</small></span><ArrowRight/></button><button onClick={()=>setPage("Settings")}><Settings/><span><strong>Preferences</strong><small>Appearance and store settings</small></span><ArrowRight/></button><button onClick={onLogout}><LogOut/><span><strong>Sign out</strong><small>End your customer session</small></span><ArrowRight/></button></div></main>;
}
