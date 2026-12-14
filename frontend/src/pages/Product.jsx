import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Star, ShieldCheck, Truck, Plus, Minus } from 'lucide-react';
import api from '../services/api';
import { useShop } from '../context/ShopContext';
export default function Product() {
  const {id}=useParams(),[p,setP]=useState(null),[qty,setQty]=useState(1); const {addToCart}=useShop();
  useEffect(()=>{api.get(`/products/${id}`).then(r=>setP(r.data.product)).catch(console.error)},[id]);
  if(!p)return <main className="wrap page-space"><div className="empty-state">Loading product…</div></main>;
  return <main className="wrap page-space"><Link to="/shop" className="back-link"><ArrowLeft size={15}/> Back to collection</Link><div className="product-detail"><div className="detail-image"><img src={p.image} alt={p.name}/></div><div className="detail-copy"><div className="eyebrow">{p.category.toUpperCase()}</div><h1>{p.name}</h1><div className="detail-rating"><Star size={16} fill="currentColor"/> {p.rating} <span>·</span> Customer favourite</div><div className="detail-price">₹{p.price.toLocaleString('en-IN')} {p.originalPrice>p.price&&<del>₹{p.originalPrice.toLocaleString('en-IN')}</del>}</div><p>{p.description}</p><div className="stock-line">{p.stock>0?`${p.stock} available`:'Currently out of stock'}</div><div className="purchase-row"><div className="qty-control"><button onClick={()=>setQty(Math.max(1,qty-1))}><Minus size={14}/></button><b>{qty}</b><button onClick={()=>setQty(Math.min(p.stock,qty+1))}><Plus size={14}/></button></div><button className="btn btn-primary" disabled={!p.stock} onClick={()=>{for(let i=0;i<qty;i++)addToCart(p)}}>Add to bag <Plus size={17}/></button></div><div className="detail-perks"><span><Truck size={17}/> Free shipping over ₹1,500</span><span><ShieldCheck size={17}/> Secure demo checkout</span></div></div></div></main>;
}
