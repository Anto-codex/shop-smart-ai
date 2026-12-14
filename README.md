# ShopSmart AI — AI-Powered E-Commerce Platform

A full-stack academic project demonstrating a modern e-commerce workflow with AI-assisted product discovery.

## Technology stack
- Frontend: React, Vite, React Router, Axios, Lucide React
- Styling: Custom responsive CSS (gradients, glass panels, responsive layouts)
- Backend: Node.js, Express
- Database: MongoDB + Mongoose
- Authentication: JWT + bcrypt
- AI: Optional OpenAI Responses API integration, with a local recommendation fallback

## Main features
- Responsive storefront, category browsing, search and sorting
- Product details, cart and checkout
- JWT registration and login
- Order creation and order history
- Admin product and order management
- AI shopping assistant and personalized product recommendations
- Seed script with sample products
- API documentation, test checklist, report template and presentation outline

## Requirements
- Node.js 18+
- MongoDB Community Server or MongoDB Atlas
- npm

## Quick start

### 1. Backend
```bash
cd backend
cp .env.example .env
# Set MONGODB_URI and JWT_SECRET in .env
npm install
npm run seed
npm run dev
```
API runs at `http://localhost:5000`. Health check: `http://localhost:5000/api/health`.

### 2. Frontend
Open another terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

### 3. Demo admin account
After running the seed script:
- Email: `admin@shopsmart.demo`
- Password: `Admin@123`

Demo customer:
- Email: `customer@shopsmart.demo`
- Password: `Customer@123`

Change these credentials before any public deployment.

## AI setup
The app works without an API key using its local product-matching recommendation engine.
To enable the OpenAI-powered assistant:
1. Add `OPENAI_API_KEY` to `backend/.env`.
2. Optionally set `OPENAI_MODEL` to a model available to your account.
3. Restart the backend.

Never place API keys in frontend code or commit `.env`.

## Project structure
```text
ShopSmart-AI/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── ...
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── server.js
│   └── ...
└── docs/
```

## Academic submission checklist
- [ ] Source code folders (`frontend`, `backend`)
- [ ] Database schema and seed data
- [ ] Project report (`docs/PROJECT_REPORT.md`)
- [ ] Abstract and problem statement
- [ ] System architecture and API documentation
- [ ] Test cases and test execution record
- [ ] Presentation outline
- [ ] Screenshots of your own running application
- [ ] Add student details, guide name, department and institution
- [ ] Replace demo credentials and configure your own environment

## Important notes
- Checkout creates an order record; this academic demo does not charge a real payment method.
- For production, add a payment gateway, rate limiting, email verification, password reset, audit logging, image upload storage and deployment secrets management.
- Product images use remote Unsplash image URLs. Replace them with locally hosted/licensed images if required by your institution.
