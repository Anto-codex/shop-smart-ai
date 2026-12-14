# SHOPSMART AI
## AI-Powered E-Commerce Platform — Project Report

> **Student instruction:** Replace every bracketed field with your own details. Add screenshots captured from your own running application. Do not submit fabricated test results.

### Title page
- Project title: ShopSmart AI — AI-Powered E-Commerce Platform
- Submitted by: [Student name]
- Register number: [Register number]
- Department: [Department]
- Institution: [College name]
- Project guide: [Guide name]
- Academic year: [Academic year]

## 1. Abstract
ShopSmart AI is a full-stack e-commerce web application designed to improve product discovery and simplify online shopping. The system combines a responsive React interface, a Node.js and Express REST API, MongoDB data storage, secure user authentication, product and order management, and an AI-assisted shopping feature. Users can browse products, search by keyword, filter by category, add products to a cart, place demo orders and review their order history. Administrators can manage the catalogue and update order statuses. The AI assistant uses catalogue-aware recommendations and can optionally connect to an OpenAI model to generate conversational shopping guidance. A local recommendation fallback keeps the feature demonstrable without an external API key.

## 2. Introduction
Online stores may present many products, making it difficult for customers to identify suitable items. ShopSmart AI provides a unified platform for catalogue exploration, shopping workflows and guided product discovery. It is developed as an academic demonstration of full-stack web development and practical AI integration.

## 3. Problem statement
Customers often need to move between search, product details and decision-making without contextual guidance. Small demonstration stores also need a simple way to manage products and orders. The project addresses these needs through a single web application with role-based access and an AI-assisted discovery layer.

## 4. Objectives
1. Develop a responsive and accessible e-commerce interface.
2. Implement registration, login and token-based authentication.
3. Store users, products and orders in MongoDB.
4. Implement catalogue search, category filtering and sorting.
5. Support cart management and demo checkout.
6. Provide administrator product and order management.
7. Build catalogue-aware AI recommendations and a conversational assistant.
8. Document setup, APIs and test scenarios.

## 5. Scope
The academic prototype covers product discovery, cart, order placement without real payment, order history and administrator catalogue/order operations. Production payment processing, logistics integration, email notifications and advanced fraud detection are outside the current scope.

## 6. Technology overview
| Layer | Technology | Responsibility |
|---|---|---|
| Frontend | React + Vite | UI and client-side navigation |
| Styling | CSS | Responsive visual design |
| API | Node.js + Express | Business logic and REST endpoints |
| Database | MongoDB + Mongoose | Persistent document storage |
| Security | bcrypt + JWT | Password hashing and authentication |
| AI | OpenAI API (optional) + local matching | Conversational guidance and recommendations |

## 7. System modules
- **Authentication:** registration, login, password hashing and JWT verification.
- **Product catalogue:** browse, search, filter, sort and view product details.
- **Cart:** add products, change quantities and remove products.
- **Checkout and orders:** validate stock, calculate totals and create an order.
- **Admin:** add/delete products and update order statuses.
- **AI assistant:** rank catalogue products against user prompt terms and optionally generate a natural-language answer using an OpenAI model.

## 8. System architecture
The browser-based React client sends HTTP requests to the Express API. Express validates requests and uses Mongoose models to read/write MongoDB. Protected endpoints validate JWTs. The AI route retrieves relevant catalogue products and either uses local matching or calls the configured OpenAI API.

```text
Customer / Administrator
          |
          v
React + Vite Frontend
          |
       REST / JSON
          |
          v
Node.js + Express API
    |       |        |
    v       v        v
  JWT    Mongoose   AI Service
 Auth       |       /      \
            v      Local   OpenAI
          MongoDB
```

## 9. Database design
### User
- name: string
- email: unique string
- password: hashed string
- role: customer or admin
- timestamps

### Product
- name, description, category
- price, originalPrice, image
- rating, stock, tags, featured
- timestamps

### Order
- user reference
- items: product reference, product snapshot, price and quantity
- shipping address
- subtotal, shipping, total and status
- timestamps

### Relationships
One user can place many orders. An order contains one or more product line items. Each order item references a product while retaining a snapshot of its name and price at purchase time.

## 10. AI feature
The recommendation service tokenizes a customer's prompt and compares terms with product names, descriptions, categories and tags. Products with more matching terms are ranked higher, with small relevance boosts for featured and highly rated products. If an OpenAI API key is configured, the assistant uses the retrieved catalogue context to generate a conversational response. The model is instructed not to invent catalogue items or claim that payment/order actions have occurred. Without a key, the local recommendation mode remains available.

## 11. Security considerations
Passwords are hashed using bcrypt. JWT-protected endpoints require a bearer token. Administrator routes check the authenticated user's role. API keys are stored in backend environment variables. For production, add request rate limiting, stricter validation, secure cookies or hardened token storage, CSRF protections where applicable, logging, monitoring and payment security review.

## 12. Installation and execution
Follow the root README. Start MongoDB, configure `backend/.env`, install backend dependencies, seed the database, run the API and then start the frontend. Capture screenshots of the home page, product listing, product detail, cart, checkout, AI assistant and admin dashboard.

## 13. Testing
Use the checklist in `TEST_CASES.md`. Record actual expected/observed outcomes and attach screenshots or logs. Do not mark a test as passed until it has been executed.

## 14. Limitations
- Demo checkout does not collect real payments.
- Recommendation ranking is a lightweight catalogue matching approach, not a trained machine-learning model.
- OpenAI mode requires a valid API key, network access and API usage budget.
- Demo credentials and seed data are for local academic evaluation only.
- Image URLs depend on third-party image hosting.

## 15. Future enhancements
Payment gateway sandbox integration, wishlist, product reviews, image upload, email notifications, delivery tracking, advanced semantic/vector search, analytics dashboard, recommendation model trained on interaction data, automated tests and cloud deployment.

## 16. Conclusion
ShopSmart AI demonstrates how a modern frontend, REST backend, database, authentication and an AI-assisted discovery feature can work together in an e-commerce application. The modular design provides a foundation for further development and evaluation.

## References
- React documentation: https://react.dev/
- Vite documentation: https://vite.dev/
- Express documentation: https://expressjs.com/
- MongoDB documentation: https://www.mongodb.com/docs/
- Mongoose documentation: https://mongoosejs.com/docs/
- OpenAI API documentation: https://platform.openai.com/docs/
