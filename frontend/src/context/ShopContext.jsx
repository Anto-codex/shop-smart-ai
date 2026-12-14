import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import api from '../services/api';
const ShopContext = createContext(null);
export function ShopProvider({ children }) {
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem('shopsmart_cart') || '[]'));
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('shopsmart_user') || 'null'));
  const [products, setProducts] = useState([]);
  useEffect(() => { localStorage.setItem('shopsmart_cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem('shopsmart_user', JSON.stringify(user)); }, [user]);
  const loadProducts = async () => {
    const { data } = await api.get('/products');
    setProducts(data.products);
    return data.products;
  };
  const addToCart = product => setCart(old => {
    const found = old.find(x => x._id === product._id);
    return found ? old.map(x => x._id === product._id ? { ...x, quantity: Math.min(x.quantity + 1, product.stock) } : x)
      : [...old, { ...product, quantity: 1 }];
  });
  const updateQty = (id, quantity) => setCart(old => old.map(x => x._id === id ? { ...x, quantity: Math.max(1, Math.min(Number(quantity), x.stock)) } : x));
  const removeFromCart = id => setCart(old => old.filter(x => x._id !== id));
  const login = data => { localStorage.setItem('shopsmart_token', data.token); setUser(data.user); };
  const logout = () => { localStorage.removeItem('shopsmart_token'); setUser(null); };
  const value = useMemo(() => ({ cart, user, products, loadProducts, addToCart, updateQty, removeFromCart, setCart, login, logout }), [cart,user,products]);
  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}
export const useShop = () => useContext(ShopContext);
