# E-Commerce App Backend

This is the backend API for the E-Commerce App, designed to run seamlessly with the React frontend. It provides standard RESTful endpoints for rendering products and managing order checkouts. 

## Features
- **Express.js API**: Handles RESTful routes.
- **Auto-Seeding**: Initially fetches real product data from `FakeStoreAPI` to prepopulate the MongoDB database for a plug-and-play experience.
- **MongoDB + Mongoose**: For schemaless document storage.
- **Security Check**: Comes with `cors` and `helmet` out-of-the-box.
- **Testing**: Bundled with Jest and Supertest.

## Environment Variables

Make sure to have a `.env` file in the `/backend` folder with the following:

```
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/ecommarce_app
```

## Running the App

The project is configured so that you can run both the frontend and backend with a single command from the root directory.

1. Install dependencies for root: `npm install`
2. Run concurrently: `npm run dev`

Alternatively, you can run the backend separately:
```bash
cd backend
npm install
npm run dev
```

## Available Endpoints

### Products
- `GET /api/products` - Returns a list of all products.
- `GET /api/products/:id` - Returns a specific product by ID.

### Orders
- `POST /api/orders` - Creates a new checkout order. Takes a JSON body of:
  ```json
  {
    "orderItems": [...cartItems],
    "totalPrice": 120.50
  }
  ```

## Testing

Run tests by going to the backend directory and executing:
```bash
npm run test
```
