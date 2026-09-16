# Backend

Express and PostgreSQL API for the product catalog.

## Requirements

- Node.js 18 or newer
- A PostgreSQL database, such as Neon
- An Arcjet API key

## Setup

From the project root:

```bash
npm install
```

Create a `.env` file in the project root:

```env
DATABASE_URL=your-postgresql-connection-string
ARCJET_KEY=your-arcjet-api-key
PORT=3000
```

`PORT` is optional and defaults to `3000`. Keep `.env` out of version control.

## Run the API

From the project root:

```bash
npm start
```

The server connects to PostgreSQL, creates the `products` table when necessary, and listens at `http://localhost:3000` by default.

To populate the database with sample products:

```bash
node backend/seeds/product.js
```

The seed script clears existing products before inserting the sample data.

## API

Base URL: `http://localhost:3000/api/products`

All successful responses use the following envelope:

```json
{
  "success": true,
  "data": {}
}
```

### List products

```http
GET /api/products
```

Returns products ordered by newest first.

### Get a product

```http
GET /api/products/:id
```

### Create a product

```http
POST /api/products
Content-Type: application/json
```

Request body:

```json
{
  "name": "Wireless Headphones",
  "price": 99.99,
  "image": "https://example.com/headphones.jpg"
}
```

### Update a product

```http
PUT /api/products/:id
Content-Type: application/json
```

The request body must include `name`, `price`, and `image`.

### Delete a product

```http
DELETE /api/products/:id
```

## Database schema

The API creates this table automatically at startup:

| Column | Type | Notes |
| --- | --- | --- |
| `id` | `SERIAL` | Primary key |
| `name` | `VARCHAR(255)` | Required |
| `image` | `VARCHAR(255)` | Required |
| `price` | `DECIMAL(10,2)` | Required |
| `created_at` | `TIMESTAMP` | Defaults to the current time |

## Middleware and protection

The server enables JSON parsing, CORS, Helmet security headers, Morgan request logging, and Arcjet protection. Arcjet applies bot detection, shield rules, and token-bucket rate limiting to API requests. Rate-limited or blocked requests return an error response such as `429`.

When `NODE_ENV=production`, the server also serves the built frontend from `frontend/dist`.