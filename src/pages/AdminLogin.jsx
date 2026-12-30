import React, { useState } from "react";
import { ShieldCheck, Eye, EyeOff, LockKeyhole, UserRound, ArrowLeft, BookOpen } from "lucide-react";

const DEMO_USERNAME = "admin";
const DEMO_PASSWORD = "bookverse123";

export default function AdminLogin({ onLogin, setPage }) {
  const [username,setUsername] = useState("");
  const [password,setPassword] = useState("");
  const [showPassword,setShowPassword] = useState(false);
  const [error,setError] = useState("");
  const [loading,setLoading] = useState(false);

  const submit = event => {
    event.preventDefault();
    setError("");
    setLoading(true);
    // Frontend-only demonstration: this is a local credential check, not secure server authentication.
    window.setTimeout(() => {
      if(username.trim()===DEMO_USERNAME && password===DEMO_PASSWORD){
        onLogin();
      } else {
        setError("Incorrect username or password. Please try again.");
      }
      setLoading(false);
    },350);
  };

  return <main className="admin-login-page">
    <section className="admin-login-card">
      <button className="admin-login-back" type="button" onClick={()=>setPage("Home")}><ArrowLeft size={15}/> Back to bookstore</button>
      <div className="admin-login-brand"><span><BookOpen size={25}/></span><div><strong>BookVerse</strong><small>ADMINISTRATION PORTAL</small></div></div>
      <div className="admin-login-icon"><ShieldCheck size={25}/></div>
      <span className="eyebrow">RESTRICTED AREA</span>
      <h1>Admin sign in</h1>
      <p className="admin-login-description">Enter your administrator credentials to access the bookstore dashboard.</p>
      <form onSubmit={submit}>
        <label>Username
          <span className="admin-login-input"><UserRound size={16}/><input autoComplete="username" value={username} onChange={e=>setUsername(e.target.value)} placeholder="Enter admin username" required/></span>
        </label>
        <label>Password
          <span className="admin-login-input"><LockKeyhole size={16}/><input autoComplete="current-password" type={showPassword?"text":"password"} value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter admin password" required/><button type="button" onClick={()=>setShowPassword(v=>!v)} aria-label={showPassword?"Hide password":"Show password"}>{showPassword?<EyeOff size={16}/>:<Eye size={16}/>}</button></span>
        </label>
        {error&&<div className="admin-login-error" role="alert">{error}</div>}
        <button className="primary-button admin-login-submit" type="submit" disabled={loading}>{loading?"Checking credentials...":"Sign in to dashboard"} <ArrowLeft size={15}/></button>
      </form>
      <div className="admin-demo-credentials"><strong>Demo administrator account</strong><span>Username: <code>admin</code></span><span>Password: <code>bookverse123</code></span></div>
      <small className="admin-login-note">Frontend university project · Demo authentication only</small>
    </section>
  </main>;
}
