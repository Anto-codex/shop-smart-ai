import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { connectDB } from './config/db.js';
import User from './models/User.js';
import Product from './models/Product.js';

const products = [
  ['Aura Wireless Headphones','Electronics','Immersive sound, soft cushions and all-day battery life.',2499,3299,'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900',4.8,24,['audio','wireless','music'],true],
  ['Nova Smart Watch','Electronics','A sleek everyday companion for activity and notifications.',3199,3999,'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900',4.7,18,['wearable','fitness','smart'],true],
  ['Studio Everyday Backpack','Accessories','A minimal, durable backpack with a padded laptop sleeve.',1899,2299,'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900',4.6,30,['bag','travel','laptop'],true],
  ['Cloud Knit Sneakers','Fashion','Lightweight comfort for everyday movement.',2799,3499,'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900',4.5,15,['shoes','sneakers','fashion'],true],
  ['Ceramic Pour-over Set','Home','A beautiful coffee ritual starter set for slow mornings.',1299,1599,'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900',4.8,12,['coffee','kitchen','home'],false],
  ['Lumen Desk Lamp','Home','Warm adjustable lighting for focused work and reading.',1599,1999,'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900',4.4,21,['lamp','desk','office'],false],
  ['Pocket Bluetooth Speaker','Electronics','Compact sound with a bold, balanced profile.',1799,2199,'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=900',4.5,17,['speaker','audio','bluetooth'],false],
  ['Minimal Leather Wallet','Accessories','A slim everyday wallet with practical card storage.',899,1199,'https://images.unsplash.com/photo-1627123424574-724758594e93?w=900',4.3,40,['wallet','leather','accessories'],false],
  ['Botanical Skincare Kit','Beauty','A gentle daily-care set with a clean, fresh feel.',1499,1899,'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=900',4.6,14,['skincare','beauty','self care'],true],
  ['Arc Sunglasses','Fashion','Modern lightweight frames for sunny days.',1099,1399,'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=900',4.2,26,['sunglasses','style','fashion'],false],
  ['Travel Tumbler','Home','Double-wall insulated tumbler for daily hydration.',699,899,'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=900',4.4,50,['bottle','travel','drink'],false],
  ['Mechanical Keyboard','Electronics','A tactile compact keyboard for work and play.',3499,4299,'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=900',4.9,9,['keyboard','computer','gaming'],true]
];
await connectDB();
await User.deleteMany({ email: { $in: ['admin@shopsmart.demo','customer@shopsmart.demo'] } });
await User.create([
  { name:'ShopSmart Admin', email:'admin@shopsmart.demo', password:await bcrypt.hash('Admin@123',12), role:'admin' },
  { name:'Demo Customer', email:'customer@shopsmart.demo', password:await bcrypt.hash('Customer@123',12), role:'customer' }
]);
await Product.deleteMany({});
await Product.insertMany(products.map(([name,category,description,price,originalPrice,image,rating,stock,tags,featured]) =>
  ({name,category,description,price,originalPrice,image,rating,stock,tags,featured})));
console.log('Seed complete: demo users and sample catalogue created.');
await mongoose.disconnect();
