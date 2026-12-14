import { Link, NavLink } from 'react-router-dom';
import { ShoppingBag, Sparkles, UserRound, LogOut, LayoutDashboard } from 'lucide-react';
import { useShop } from '../context/ShopContext';
export default function Navbar() {
  const { cart, user, logout } = useShop();
  return <header className="navbar"><div className="nav-inner">
    <Link to="/" className="brand"><span className="brand-mark"><ShoppingBag size={19}/></span><span>shop<span className="brand-accent">smart</span><small>AI</small></span></Link>
    <nav><NavLink to="/">Discover</NavLink><NavLink to="/shop">Shop</NavLink><NavLink to="/assistant"><Sparkles size={15}/> AI assistant</NavLink></nav>
    <div className="nav-actions">
      {user?.role === 'admin' && <Link className="icon-btn" to="/admin" title="Admin"><LayoutDashboard size={18}/></Link>}
      <Link className="icon-btn cart-link" to="/cart" aria-label="Cart"><ShoppingBag size={19}/><b>{cart.reduce((n,x)=>n+x.quantity,0)}</b></Link>
      {user ? <button className="icon-btn" onClick={logout} title="Sign out"><LogOut size={18}/></button> : <Link className="sign-in" to="/login"><UserRound size={16}/> Sign in</Link>}
    </div>
  </div></header>;
}
