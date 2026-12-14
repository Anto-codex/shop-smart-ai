import { Router } from 'express';
import OpenAI from 'openai';
import { recommendProducts } from '../services/recommendations.js';
const router = Router();

router.post('/assistant', async (req, res) => {
  try {
    const message = String(req.body.message || '').trim();
    if (!message) return res.status(400).json({ message: 'Please enter a question.' });
    const recommendations = await recommendProducts(message);
    let reply;
    if (process.env.OPENAI_API_KEY) {
      const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
      const catalog = recommendations.map(p => `${p.name} (${p.category}) — ₹${p.price}: ${p.description}`).join('\n');
      const response = await client.responses.create({
        model: process.env.OPENAI_MODEL || 'gpt-4.1-mini',
        instructions: 'You are ShopSmart AI, a helpful shopping assistant. Use only the supplied catalogue for product claims. Be concise, friendly, and never claim an order or payment was completed.',
        input: `Customer question: ${message}\nRelevant catalogue items:\n${catalog || 'No matching catalogue items.'}`
      });
      reply = response.output_text || 'I could not prepare a response. Please try again.';
    } else {
      reply = recommendations.length
        ? `Here are a few options that may match your request: ${recommendations.map(p => `${p.name} (₹${p.price})`).join(', ')}. You can open a product card to see more details.`
        : 'I could not find a close match yet. Try asking for a category such as electronics, fashion, home or accessories.';
    }
    res.json({ reply, recommendations, mode: process.env.OPENAI_API_KEY ? 'openai' : 'local' });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: 'The shopping assistant is temporarily unavailable.' });
  }
});
router.post('/recommendations', async (req, res) => {
  try { res.json({ products: await recommendProducts(req.body.prompt || '') }); }
  catch (e) { res.status(500).json({ message: e.message }); }
});
export default router;
