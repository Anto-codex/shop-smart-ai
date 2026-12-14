import Product from '../models/Product.js';

export async function recommendProducts(prompt = '') {
  const products = await Product.find().limit(100);
  const terms = prompt.toLowerCase().split(/[^a-z0-9]+/).filter(x => x.length > 2);
  const ranked = products.map(p => {
    const text = `${p.name} ${p.description} ${p.category} ${(p.tags || []).join(' ')}`.toLowerCase();
    const score = terms.reduce((n, term) => n + (text.includes(term) ? 2 : 0), 0) + (p.featured ? 0.5 : 0) + p.rating / 10;
    return { product: p, score };
  }).sort((a,b) => b.score - a.score).slice(0, 4);
  return ranked.map(x => x.product);
}
