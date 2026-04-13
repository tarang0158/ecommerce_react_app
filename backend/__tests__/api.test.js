const request = require('supertest');
const express = require('express');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const productRoutes = require('../routes/productRoutes');
const orderRoutes = require('../routes/orderRoutes');
const Product = require('../models/Product');

const app = express();
app.use(express.json());
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

let mongoServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await mongoose.connect(uri);
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

describe('Product API', () => {
  // Clear DB between tests
  beforeEach(async () => {
    await Product.deleteMany({});
  });

  it('GET /api/products should fetch products', async () => {
    // Insert dummy product
    await Product.create({
      id: 1,
      title: 'Fjallraven - Foldsack No. 1 Backpack',
      price: 109.95,
      description: 'Your perfect pack',
      category: "men's clothing",
      image: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg',
    });

    const res = await request(app).get('/api/products');
    expect(res.statusCode).toEqual(200);
    expect(res.body.length).toBeGreaterThan(0);
    expect(res.body[0].title).toBe('Fjallraven - Foldsack No. 1 Backpack');
  });
});

describe('Order API', () => {
  it('POST /api/orders should create an order', async () => {
    const orderData = {
      orderItems: [
        { id: 1, title: 'Item 1', price: 100 }
      ],
      totalPrice: 100
    };

    const res = await request(app).post('/api/orders').send(orderData);
    expect(res.statusCode).toEqual(201);
    expect(res.body.status).toBe('Placed');
    expect(res.body.totalPrice).toBe(100);
  });
});
