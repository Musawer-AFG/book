import React from "react";
import { PackageCheck, ArrowRight, ShoppingBag, CalendarDays } from "lucide-react";
import { money } from "../utils/storage.js";

export default function Orders({ orders, setPage }) {
  return <main className="inner-page"><div className="page-heading"><div><span className="eyebrow">YOUR BOOKVERSE PURCHASES</span><h1>Order history</h1><p>All your orders, together in one place.</p></div><PackageCheck size={45} className="page-heading-icon"/></div>
    {orders.length===0?<div className="empty-state"><ShoppingBag size={38}/><h2>No orders yet</h2><p>Your future book orders will appear here.</p><button className="primary-button" onClick={()=>setPage("Shop")}>Explore books <ArrowRight size={15}/></button></div>:<div className="orders-list">{orders.map(order=><article className="order-card" key={order.id}><div className="order-card-head"><div><span className="eyebrow">ORDER NUMBER</span><strong>{order.id}</strong></div><span className="order-status"><i/>{order.status}</span></div><div className="order-date"><CalendarDays size={14}/>{order.date}</div><div className="order-products">{order.items.map((item,i)=><div key={i}><span className="order-product-qty">{item.quantity}×</span><span>{item.title}</span><strong>{money(item.price*item.quantity)}</strong></div>)}</div><div className="order-card-bottom"><span>{order.items.reduce((n,i)=>n+i.quantity,0)} items</span><strong>Total: {money(order.total)}</strong></div></article>)}</div>}
  </main>;
}
