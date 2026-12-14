import { Link } from 'react-router-dom';
import { Star, Plus } from 'lucide-react';
import { useShop } from '../context/ShopContext';
export default function ProductCard({ product }) {
  const { addToCart } = useShop();
  return <article className="product-card">
    <Link to={`/product/${product._id}`} className="product-image"><img src={product.image} alt={product.name} loading="lazy"/>{product.featured && <span className="tag">Popular</span>}</Link>
    <div className="product-info"><div className="product-meta"><span>{product.category}</span><span className="rating"><Star size={13} fill="currentColor"/> {product.rating}</span></div>
      <Link to={`/product/${product._id}`} className="product-name">{product.name}</Link>
      <div className="product-bottom"><div><strong>₹{product.price.toLocaleString('en-IN')}</strong>{product.originalPrice > product.price && <del>₹{product.originalPrice.toLocaleString('en-IN')}</del>}</div>
        <button className="add-btn" onClick={()=>addToCart(product)} aria-label="Add to cart"><Plus size={17}/></button></div>
    </div>
  </article>;
}
