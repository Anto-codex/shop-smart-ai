import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import api from '../services/api';
import { useShop } from '../context/ShopContext';
export default function Checkout() {
 const {cart,user,setCart}=useShop(),nav=useNavigate(); const [form,setForm]=useState({fullName:user?.name||'',phone:'',address:'',city:'',postalCode:''}),[error,setError]=useState(''),[busy,setBusy]=useState(false);
 const subtotal=cart.reduce((n,x)=>n+x.price*x.quantity,0),shipping=subtotal>=1500?0:79;
 const change=e=>setForm({...form,[e.target.name]:e.target.value});
 const submit=async e=>{e.preventDefault();setError('');if(!user)return nav('/login');setBusy(true);try{const {data}=await api.post('/orders',{items:cart.map(x=>({productId:x._id,quantity:x.quantity})),shippingAddress:form});setCart([]);nav('/orders',{state:{success:true,orderId:data.order._id}})}catch(e){setError(e.response?.data?.message||'Could not place order. Please try again.')}finally{setBusy(false)}};
 if(!cart.length)return <main className="wrap page-space empty-state">Your bag is empty. <Link to="/shop">Browse products</Link></main>;
 return <main className="wrap page-space"><div className="page-title"><div className="eyebrow">ALMOST YOURS</div><h1>Checkout <em>with ease.</em></h1><p>Enter your delivery details to place this demo order.</p></div><div className="checkout-layout"><form className="checkout-form" onSubmit={submit}><h2>Delivery details</h2>{['fullName','phone','address','city','postalCode'].map((k)=><label key={k}>{({fullName:'Full name',phone:'Phone number',address:'Street address',city:'City',postalCode:'Postal code'})[k]}<input required name={k} value={form[k]} onChange={change} placeholder={`Enter ${k==='fullName'?'your name':k}`} /></label>)}{error&&<p className="error-msg">{error}</p>}<button className="btn btn-primary full-btn" disabled={busy}>{busy?'Placing order…':'Place demo order'}</button><small className="muted">No real payment is collected in this academic demo.</small></form><aside className="summary-card"><h3>Your order</h3>{cart.map(x=><div key={x._id}><span>{x.name} × {x.quantity}</span><b>₹{(x.price*x.quantity).toLocaleString('en-IN')}</b></div>)}<div><span>Shipping</span><b>{shipping?'₹'+shipping:'Free'}</b></div><div className="summary-total"><span>Total</span><b>₹{(subtotal+shipping).toLocaleString('en-IN')}</b></div></aside></div></main>;
}
