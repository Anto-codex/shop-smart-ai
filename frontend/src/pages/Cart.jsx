import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import { useShop } from '../context/ShopContext';
export default function Cart() {
  const {cart,updateQty,removeFromCart}=useShop(); const nav=useNavigate();
  const subtotal=cart.reduce((n,x)=>n+x.price*x.quantity,0),shipping=subtotal===0||subtotal>=1500?0:79;
  return <main className="wrap page-space"><div className="page-title"><div className="eyebrow">YOUR BAG</div><h1>A few <em>good choices.</em></h1><p>Review your finds before checking out.</p></div>
    {!cart.length?<div className="empty-cart"><span><ShoppingBag size={30}/></span><h2>Your bag is taking a little break.</h2><p>Let's find something worth bringing home.</p><Link to="/shop" className="btn btn-primary">Explore the shop <ArrowRight size={16}/></Link></div>:
    <div className="cart-layout"><div className="cart-items">{cart.map(x=><div className="cart-item" key={x._id}><img src={x.image} alt={x.name}/><div className="cart-item-info"><span>{x.category}</span><b>{x.name}</b><strong>₹{x.price.toLocaleString('en-IN')}</strong><div className="qty-control"><button onClick={()=>updateQty(x._id,x.quantity-1)}><Minus size={13}/></button><b>{x.quantity}</b><button onClick={()=>updateQty(x._id,x.quantity+1)}><Plus size={13}/></button></div></div><button className="remove-btn" onClick={()=>removeFromCart(x._id)} aria-label="Remove"><Trash2 size={17}/></button></div>)}</div>
    <aside className="summary-card"><h3>Order summary</h3><div><span>Subtotal</span><b>₹{subtotal.toLocaleString('en-IN')}</b></div><div><span>Shipping</span><b>{shipping===0?'Free':`₹${shipping}`}</b></div><div className="summary-total"><span>Total</span><b>₹{(subtotal+shipping).toLocaleString('en-IN')}</b></div><button className="btn btn-primary full-btn" onClick={()=>nav('/checkout')}>Continue to checkout <ArrowRight size={16}/></button><small>Shipping is free on orders above ₹1,500.</small></aside></div>}
  </main>;
}
