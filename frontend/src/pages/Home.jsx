import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Sparkles, ShieldCheck, Truck, RefreshCw, ChevronRight } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { useShop } from '../context/ShopContext';
const categories = ['All','Electronics','Fashion','Home','Accessories','Beauty'];
export default function Home() {
  const { products, loadProducts } = useShop();
  const [active, setActive] = useState('All');
  useEffect(()=>{ loadProducts().catch(console.error); },[]);
  const shown = products.filter(p=>active==='All'||p.category===active).slice(0,8);
  return <main id="top">
    <section className="hero wrap"><div className="hero-copy"><div className="eyebrow"><span className="pulse"></span> THE FUTURE OF FINDING YOUR FAVOURITES</div>
      <h1>Less scrolling.<br/><em>More finding.</em></h1><p>Meet your new favourite way to shop. Discover thoughtful picks, get AI-powered recommendations and make every choice count.</p>
      <div className="hero-actions"><Link to="/shop" className="btn btn-primary">Explore collection <ArrowUpRight size={17}/></Link><Link to="/assistant" className="btn btn-ghost"><Sparkles size={16}/> Ask ShopSmart AI</Link></div>
      <div className="hero-proof"><div className="avatar-stack"><i>J</i><i>A</i><i>M</i><i>+</i></div><span><b>Made for curious shoppers</b><small>Discover something good today</small></span></div>
    </div><div className="hero-art"><div className="orb orb-one"></div><div className="orb orb-two"></div><div className="hero-product"><img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900" alt="Premium headphones"/><div className="floating-note note-top"><Sparkles size={15}/> AI picked for you</div><div className="floating-note note-bottom"><span className="note-dot"></span> Your next great find</div></div><div className="hero-stamp">GOOD<br/>FINDS<br/><span>✳</span></div></div>
    </section>
    <section className="benefits wrap" id="features"><div><span className="benefit-icon"><Sparkles/></span><span><b>Smart discovery</b><small>Find products that fit you</small></span></div><div><span className="benefit-icon"><ShieldCheck/></span><span><b>Thoughtful picks</b><small>Details at a glance</small></span></div><div><span className="benefit-icon"><Truck/></span><span><b>Easy checkout</b><small>A smooth shopping flow</small></span></div><div><span className="benefit-icon"><RefreshCw/></span><span><b>Made for you</b><small>Recommendations that learn</small></span></div></section>
    <section className="section wrap"><div className="section-heading"><div><div className="eyebrow">A LITTLE SOMETHING FOR EVERYONE</div><h2>Find your <em>next favourite.</em></h2><p>Handpicked essentials to make everyday feel a little better.</p></div><Link to="/shop" className="text-link">View all products <ArrowUpRight size={16}/></Link></div>
      <div className="category-pills">{categories.map(c=><button key={c} className={active===c?'active':''} onClick={()=>setActive(c)}>{c}</button>)}</div>
      <div className="product-grid">{shown.map(p=><ProductCard key={p._id} product={p}/>)}</div>
      {!shown.length && <div className="empty-state">Products will appear here once the database is seeded. <Link to="/shop">Browse shop</Link></div>}
    </section>
    <section className="ai-banner wrap"><div className="ai-banner-glow"></div><div className="ai-banner-content"><span className="ai-kicker"><Sparkles size={14}/> YOUR PERSONAL SHOPPING SIDEKICK</span><h2>Not sure what<br/>you're looking for?</h2><p>Tell our AI assistant what you need. We'll help narrow down the possibilities.</p><Link to="/assistant" className="btn btn-light">Meet your AI assistant <ChevronRight size={17}/></Link></div><div className="chat-preview"><div className="chat-head"><span className="ai-avatar"><Sparkles size={17}/></span><div><b>ShopSmart AI</b><small>Here to help you find it</small></div><span className="online"></span></div><div className="chat-bubble">I'm looking for a thoughtful gift under ₹2,000 🎁</div><div className="chat-answer">Absolutely! I can help you find something useful and lovely. Let's explore a few ideas…</div><div className="chat-suggestions"><span>Home & living</span><span>Accessories</span></div></div></section>
    <section className="about-strip wrap" id="about"><div><div className="eyebrow">SHOP WITH A LITTLE MORE CLARITY</div><h2>Better choices start<br/>with <em>better discovery.</em></h2></div><p>ShopSmart AI brings products, helpful information and intelligent recommendations together in one simple experience. Less guesswork, more good finds.</p></section>
  </main>;
}
