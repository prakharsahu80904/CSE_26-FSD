# CatalogFlow — Original Product Management REST API

An independently built **Product Management REST API** following clean **MVC architecture** with Node.js, Express.js, a responsive Vanilla JS dashboard, input validation, centralized error handling, and automated Jest + Supertest tests.

## Author

- **Prakhar Kumar Sahu** — [@prakharsahu80904](https://github.com/prakharsahu80904)

## Features

- Full CRUD REST API (`POST`, `GET`, `PUT`, `DELETE`) with unique SKU enforcement
- Search products (`?q=`) across name, SKU, category, and description
- Filter products by category (`?category=` or `/api/products/category/:category`)
- Combined search + category filtering in a single request
- Field-level validation middleware & numeric ID checks
- Centralized handling for malformed JSON (`400`), unknown routes (`404`), and server errors (`500`)
- Responsive dashboard UI (**CatalogFlow**) with summary metrics, view details modal, add/edit modal, delete confirmation modal, and toast alerts
- Automated API test suite using Jest & Supertest

## Folder Structure

```text
Original-Assignments/Assignment-01/
├── .gitignore
├── package.json
├── README.md
├── app.js                         # Express app configuration (exported for tests)
├── server.js                      # HTTP server entry point
├── models/
│   └── productStore.js            # In-memory product store & query helpers
├── controllers/
│   └── productController.js       # Request/response handlers
├── routes/
│   └── productRoutes.js           # REST endpoint definitions
├── middleware/
│   ├── validateProduct.js         # ID & payload validation middleware
│   └── errorMiddleware.js         # Malformed JSON, 404 & central error handlers
├── public/
│   ├── index.html                 # Dashboard markup
│   ├── styles.css                 # Responsive stylesheet
│   └── app.js                     # Frontend fetch client (XSS-safe DOM updates)
└── tests/
    └── products.api.test.js       # Jest + Supertest API test suite
```

## API Endpoints

| Method | Endpoint | Purpose | Status Codes |
|---|---|---|---|
| `GET` | `/api/health` | Health check | `200` |
| `GET` | `/api/products` | List all products (supports `?q=` & `?category=`) | `200` |
| `GET` | `/api/products/categories` | Get sorted distinct categories | `200` |
| `GET` | `/api/products/category/:category` | Filter products by category | `200`, `400` |
| `GET` | `/api/products/:id` | Get a single product by ID | `200`, `400`, `404` |
| `POST` | `/api/products` | Add a new product | `201`, `400`, `409` |
| `PUT` | `/api/products/:id` | Update an existing product | `200`, `400`, `404`, `409` |
| `DELETE` | `/api/products/:id` | Delete a product | `200`, `400`, `404` |

### Sample Request (`POST /api/products`)

```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "sku": "PERI-900",
    "name": "Wireless Mouse",
    "category": "Accessories",
    "price": 899.5,
    "stock": 40,
    "description": "Lightweight optical wireless mouse."
  }'
```

## Setup & Running Locally

```bash
cd "Original-Assignments/Assignment-01"
npm install
npm start
```

Open `http://localhost:3000` in your browser.

## Running Tests

```bash
npm test
```
