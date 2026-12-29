# CatalogFlow — Original Product Management REST API

An independently built **Product Management REST API** using **Node.js**, **Express.js (`^5.2.1`)**, **MVC architecture**, a responsive **Vanilla JavaScript** dashboard (**CatalogFlow**), input validation middleware, centralized error handling, and automated **Jest + Supertest** API tests.

## Author

- **Prakhar Kumar Sahu** — [@prakharsahu80904](https://github.com/prakharsahu80904)

---

## Project Overview

CatalogFlow provides a RESTful inventory backend (`/api/products`) paired with a single-page browser console served from `public/`. Every action in the UI communicates with the backend via live `fetch()` calls.

### Key Capabilities
- **Full CRUD:** Create, list, view single product, update, and delete products.
- **Unique SKU Enforcement:** SKUs are trimmed, normalized to uppercase, and checked for duplicates across create and update (`409 Conflict`).
- **Search & Category Filtering:** Case-insensitive search (`?q=`) across `name`, `sku`, `category`, and `description`; category filtering via `?category=` or `/api/products/category/:category`; both query parameters can be combined.
- **In-Memory Data Store:** Ships with 5 seeded products (`ELEC-101`, `ACC-204`, `OFF-309`, `AUD-412`, `ACC-218`) and a `resetStore()` helper used by the test suite for deterministic isolation. Data resets when the server restarts.
- **Safe Error Handling & UI Rendering:** Structured JSON errors with appropriate HTTP status codes, malformed JSON protection, `1mb` JSON payload limit, and XSS-safe DOM rendering (`textContent`).

---

## Tech Stack

- **Backend:** Node.js, Express.js (`^5.2.1`)
- **Frontend:** HTML5, CSS3, Vanilla JavaScript (`fetch` API)
- **Testing:** Jest (`^29.7.0`), Supertest (`^7.1.0`)
- **Storage:** In-memory JavaScript array (no external database required)

---

## Project Folder Structure

```text
Original-Assignments/Assignment-01/
├── .gitignore                     # Ignores node_modules, coverage, .env, logs, editor files
├── package.json                   # Project manifest, dependencies, start/test scripts
├── package-lock.json              # Locked dependency tree
├── README.md                      # Project & API documentation
├── app.js                         # Express app factory (middleware, static files, routes)
├── server.js                      # HTTP server entry point (reads PORT, default 3000)
├── models/
│   └── productStore.js            # Seeded in-memory store & CRUD/search/filter helpers
├── controllers/
│   └── productController.js       # Request/response handlers for all product endpoints
├── routes/
│   └── productRoutes.js           # Express Router mapping REST routes to controllers
├── middleware/
│   ├── validateProduct.js         # Positive integer ID & product payload validation
│   └── errorMiddleware.js         # Malformed JSON, 404 route & central error handlers
├── public/
│   ├── index.html                 # Dashboard layout & Add/Edit/View/Delete modals
│   ├── styles.css                 # Responsive stylesheet (teal/slate theme)
│   └── app.js                     # Client-side fetch logic, debounced search & toasts
└── tests/
    └── products.api.test.js       # Jest + Supertest API suite (22 tests)
```

---

## Installation & Running Locally

### Prerequisites
- **Node.js** `>= 18.0.0`
- **npm** (included with Node.js)

### 1. Navigate to the project folder and install dependencies

```bash
cd "Original-Assignments/Assignment-01"
npm install
```

### 2. Start the server

```bash
npm start
```

By default the server listens on port `3000` (`http://localhost:3000`). To run on a different port:

```bash
# PowerShell (Windows)
$env:PORT=4000; npm start

# macOS / Linux / Git Bash
PORT=4000 npm start
```

### 3. Open the dashboard

- **Web Console:** `http://localhost:3000`
- **API Base URL:** `http://localhost:3000/api/products`
- **Health Check:** `http://localhost:3000/api/health`

---

## Running Automated Tests

The test suite (`tests/products.api.test.js`) imports `app.js` directly with Supertest (no separate running server needed) and resets the store in `beforeEach`.

```bash
cd "Original-Assignments/Assignment-01"
npm test
```

Runs `jest --runInBand` and covers **1 test suite / 22 tests**:
- Health check (`GET /api/health`)
- Listing all products, searching by name/SKU/description, filtering by category, combined `?q=` + `?category=`, empty result sets
- Distinct sorted categories and path-based category filter
- Single product retrieval, missing ID (`404`), non-numeric / zero / negative ID (`400`)
- Creating valid products (`201`, SKU normalization), duplicate SKU (`409`), validation errors with field `details` (`400`), malformed JSON (`400`)
- Updating existing products (`200`), SKU conflict on update (`409`), updating missing ID (`404`)
- Deleting products (`200` and subsequent `404`), deleting missing ID (`404`)
- Unknown route fallback (`404`)

---

## REST API Endpoints

| Method | Endpoint | Description | Success Code | Error Codes |
|---|---|---|---|---|
| `GET` | `/api/health` | Check API health status | `200` | — |
| `GET` | `/api/products` | List all products (supports `?q=` and `?category=`) | `200` | — |
| `GET` | `/api/products/categories` | Return sorted distinct category names | `200` | — |
| `GET` | `/api/products/category/:category` | Filter products by category path parameter (case-insensitive) | `200` | `400` |
| `GET` | `/api/products/:id` | Retrieve a single product by ID | `200` | `400`, `404` |
| `POST` | `/api/products` | Create a new product | `201` | `400`, `409` |
| `PUT` | `/api/products/:id` | Update an existing product by ID | `200` | `400`, `404`, `409` |
| `DELETE` | `/api/products/:id` | Delete a product by ID | `200` | `400`, `404` |

> **Routing order note:** Static routes (`/categories` and `/category/:category`) are mounted before `/:id` so Express never parses `"categories"` as a product ID.

---

## Example JSON Requests & Responses

### `GET /api/health`
**Response (`200 OK`):**
```json
{
  "success": true,
  "status": "ok"
}
```

### `GET /api/products` *(optional: `?q=stand&category=Accessories`)*
**Response (`200 OK`):**
```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "id": 2,
      "sku": "ACC-204",
      "name": "Ergonomic Laptop Stand",
      "category": "Accessories",
      "price": 1299,
      "stock": 32,
      "description": "Foldable aluminum laptop riser with six adjustable heights.",
      "createdAt": "2026-10-02T10:30:00.000Z",
      "updatedAt": "2026-10-02T10:30:00.000Z"
    }
  ]
}
```

### `GET /api/products/categories`
**Response (`200 OK`):**
```json
{
  "success": true,
  "count": 4,
  "data": ["Accessories", "Audio", "Electronics", "Office"]
}
```

### `GET /api/products/category/Office`
**Response (`200 OK`):**
```json
{
  "success": true,
  "category": "Office",
  "count": 1,
  "data": [
    {
      "id": 3,
      "sku": "OFF-309",
      "name": "LED Desk Lamp",
      "category": "Office",
      "price": 1599,
      "stock": 14,
      "description": "Dimmable study lamp with warm, neutral, and cool light modes.",
      "createdAt": "2026-10-03T12:15:00.000Z",
      "updatedAt": "2026-10-03T12:15:00.000Z"
    }
  ]
}
```

### `GET /api/products/1`
**Response (`200 OK`):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "sku": "ELEC-101",
    "name": "Mechanical Keyboard",
    "category": "Electronics",
    "price": 3499,
    "stock": 18,
    "description": "Compact 75% wired mechanical keyboard with tactile switches.",
    "createdAt": "2026-10-01T09:00:00.000Z",
    "updatedAt": "2026-10-01T09:00:00.000Z"
  }
}
```

### `POST /api/products`
**Request Body:**
```json
{
  "sku": "peri-900",
  "name": "Wireless Mouse",
  "category": "Accessories",
  "price": 899.5,
  "stock": 40,
  "description": "Lightweight optical wireless mouse."
}
```
**Response (`201 Created`):**
```json
{
  "success": true,
  "message": "Product added successfully.",
  "data": {
    "id": 6,
    "sku": "PERI-900",
    "name": "Wireless Mouse",
    "category": "Accessories",
    "price": 899.5,
    "stock": 40,
    "description": "Lightweight optical wireless mouse.",
    "createdAt": "2026-12-29T10:00:00.000Z",
    "updatedAt": "2026-12-29T10:00:00.000Z"
  }
}
```

### `PUT /api/products/2`
**Request Body:**
```json
{
  "sku": "ACC-204",
  "name": "Pro Laptop Stand",
  "category": "Accessories",
  "price": 1499,
  "stock": 20,
  "description": "Updated aluminum stand."
}
```
**Response (`200 OK`):**
```json
{
  "success": true,
  "message": "Product updated successfully.",
  "data": {
    "id": 2,
    "sku": "ACC-204",
    "name": "Pro Laptop Stand",
    "category": "Accessories",
    "price": 1499,
    "stock": 20,
    "description": "Updated aluminum stand.",
    "createdAt": "2026-10-02T10:30:00.000Z",
    "updatedAt": "2026-12-29T10:05:00.000Z"
  }
}
```

### `DELETE /api/products/3`
**Response (`200 OK`):**
```json
{
  "success": true,
  "message": "Product deleted successfully.",
  "data": {
    "id": 3,
    "sku": "OFF-309",
    "name": "LED Desk Lamp",
    "category": "Office",
    "price": 1599,
    "stock": 14,
    "description": "Dimmable study lamp with warm, neutral, and cool light modes.",
    "createdAt": "2026-10-03T12:15:00.000Z",
    "updatedAt": "2026-10-03T12:15:00.000Z"
  }
}
```

### Error Response Examples

**Validation failure (`400 Bad Request`):**
```json
{
  "success": false,
  "error": "Validation failed.",
  "details": {
    "sku": "SKU must be 2-24 characters using letters, numbers, hyphens, or underscores.",
    "price": "Price must be a number greater than 0."
  }
}
```

**Duplicate SKU (`409 Conflict`):**
```json
{
  "success": false,
  "error": "A product with SKU \"ELEC-101\" already exists."
}
```

**Missing product (`404 Not Found`):**
```json
{
  "success": false,
  "error": "Product with ID 999 not found."
}
```

**Unknown route (`404 Not Found`):**
```json
{
  "success": false,
  "error": "Route not found: GET /api/unknown-endpoint"
}
```

---

## Validation Rules

Enforced in `middleware/validateProduct.js` and `controllers/productController.js`:

| Field / Param | Required | Rules | Normalization |
|---|---|---|---|
| `:id` (URL param) | Yes (`GET`, `PUT`, `DELETE`) | Digits only (`/^\d+$/`), positive safe integer (`> 0`) | Parsed to integer |
| Request body | Yes (`POST`, `PUT`) | Valid JSON object (not `null`, not an array), max `1mb` | — |
| `sku` | Yes | String matching `/^[A-Za-z0-9][A-Za-z0-9_-]{1,23}$/` (2–24 chars); unique across products | Trimmed & uppercased |
| `name` | Yes | String, length `2`–`100` characters | Trimmed |
| `category` | Yes | String, length `2`–`50` characters | Trimmed |
| `price` | Yes | Finite number strictly greater than `0` | Rounded to 2 decimals |
| `stock` | Yes | Integer greater than or equal to `0` | Parsed via `Number()` |
| `description` | No | String (defaults to `""`), max `400` characters | Trimmed |

---

## HTTP Status Codes

| Code | Meaning | When Returned |
|---|---|---|
| `200` | OK | Successful `GET`, `PUT`, or `DELETE` request |
| `201` | Created | Product successfully created via `POST /api/products` |
| `400` | Bad Request | Validation failure, invalid `:id`, empty category param, non-object JSON body, or malformed JSON |
| `404` | Not Found | Product ID not found, or unknown API route |
| `409` | Conflict | `sku` already exists on another product during `POST` or `PUT` |
| `500` | Internal Server Error | Unexpected unhandled server error |

---

## Sample `curl` Commands

```bash
# List all products
curl http://localhost:3000/api/products

# Search and filter together
curl "http://localhost:3000/api/products?q=stand&category=Accessories"

# Create a product
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{"sku":"PERI-900","name":"Wireless Mouse","category":"Accessories","price":899.5,"stock":40,"description":"Lightweight optical wireless mouse."}'

# Delete a product
curl -X DELETE http://localhost:3000/api/products/3
```
