import { useEffect, useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import api from '../services/api';
export default function Shop() {
  const [products,setProducts]=useState([]),[q,setQ]=useState(''),[category,setCategory]=useState('All'),[sort,setSort]=useState('newest');
  const categories=['All','Electronics','Fashion','Home','Accessories','Beauty'];
  useEffect(()=>{api.get('/products',{params:{q,category,sort}}).then(r=>setProducts(r.data.products)).catch(console.error)},[q,category,sort]);
  return <main className="wrap page-space"><div className="page-title"><div className="eyebrow">THE SHOP</div><h1>Find your <em>kind of good.</em></h1><p>Explore the collection and discover something you'll love.</p></div>
    <div className="shop-toolbar"><label className="search-box"><Search size={18}/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search products, categories..."/></label><label className="sort-select"><SlidersHorizontal size={16}/><select value={sort} onChange={e=>setSort(e.target.value)}><option value="newest">Newest first</option><option value="price_asc">Price: low to high</option><option value="price_desc">Price: high to low</option><option value="rating">Top rated</option></select></label></div>
    <div className="category-pills">{categories.map(c=><button key={c} className={category===c?'active':''} onClick={()=>setCategory(c)}>{c}</button>)}</div>
    <div className="results-line">{products.length} products to explore</div><div className="product-grid">{products.map(p=><ProductCard key={p._id} product={p}/>)}</div>
    {!products.length&&<div className="empty-state">No products found. Try another search or category.</div>}
  </main>;
}
