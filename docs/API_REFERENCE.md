# API Reference

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| GET | `/health` | No | API health |
| POST | `/auth/register` | No | Create customer account |
| POST | `/auth/login` | No | Authenticate |
| GET | `/auth/me` | User | Current user |
| GET | `/products` | No | List/search/filter/sort products |
| GET | `/products/:id` | No | Product details |
| POST | `/products` | Admin | Create product |
| PUT | `/products/:id` | Admin | Update product |
| DELETE | `/products/:id` | Admin | Delete product |
| POST | `/orders` | User | Create demo order |
| GET | `/orders/mine` | User | Current user's orders |
| GET | `/orders` | Admin | All orders |
| PATCH | `/orders/:id/status` | Admin | Update order status |
| POST | `/ai/assistant` | No | Assistant response and recommendations |
| POST | `/ai/recommendations` | No | Catalogue recommendation results |

For protected endpoints, send `Authorization: Bearer <JWT>`.
