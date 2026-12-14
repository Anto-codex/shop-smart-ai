import { Link } from 'react-router-dom';
import { Sparkles, Instagram, Github, ArrowUpRight } from 'lucide-react';
export default function Footer() {
  return <footer className="footer"><div className="footer-top"><div><Link to="/" className="brand footer-brand"><span className="brand-mark"><Sparkles size={18}/></span>shop<span className="brand-accent">smart</span><small>AI</small></Link><p>Good finds. Better decisions. A smarter way to shop.</p></div>
    <div className="footer-links"><div><b>Explore</b><Link to="/shop">All products</Link><Link to="/assistant">AI assistant</Link><Link to="/cart">Your cart</Link></div><div><b>Project</b><a href="#about">About ShopSmart</a><a href="#features">Features</a><a href="#top">Back to top <ArrowUpRight size={13}/></a></div></div></div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} ShopSmart AI · Academic project</span><span>Designed for smarter discovery ✦</span></div></footer>;
}
