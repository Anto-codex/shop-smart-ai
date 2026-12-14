import { Router } from 'express';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import { protect, adminOnly } from '../middleware/auth.js';
const router = Router();

router.post('/', protect, async (req, res) => {
  try {
    const { items, shippingAddress } = req.body;
    if (!items?.length || !shippingAddress?.address || !shippingAddress?.fullName)
      return res.status(400).json({ message: 'Cart and complete shipping details are required.' });
    const orderItems = [];
    let subtotal = 0;
    for (const item of items) {
      const product = await Product.findById(item.productId);
      const quantity = Math.max(1, Number(item.quantity) || 1);
      if (!product || product.stock < quantity) return res.status(400).json({ message: `Insufficient stock for ${product?.name || 'an item'}.` });
      product.stock -= quantity;
      await product.save();
      orderItems.push({ product: product._id, name: product.name, image: product.image, price: product.price, quantity });
      subtotal += product.price * quantity;
    }
    const shipping = subtotal >= 1500 ? 0 : 79;
    const order = await Order.create({ user: req.user._id, items: orderItems, shippingAddress, subtotal, shipping, total: subtotal + shipping });
    res.status(201).json({ order });
  } catch (e) { res.status(500).json({ message: e.message }); }
});
router.get('/mine', protect, async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({ orders });
});
router.get('/', protect, adminOnly, async (req, res) => {
  const orders = await Order.find().populate('user', 'name email').sort({ createdAt: -1 });
  res.json({ orders });
});
router.patch('/:id/status', protect, adminOnly, async (req, res) => {
  const allowed = ['Processing','Shipped','Delivered','Cancelled'];
  if (!allowed.includes(req.body.status)) return res.status(400).json({ message: 'Invalid order status.' });
  const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
  if (!order) return res.status(404).json({ message: 'Order not found.' });
  res.json({ order });
});
export default router;
