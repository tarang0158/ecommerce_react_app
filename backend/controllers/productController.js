const Product = require('../models/Product');
const axios = require('axios');

// @desc    Fetch all products
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res, next) => {
  try {
    let products = await Product.find({});
    
    // Seed DB if empty to provide seamless experience matching the original API
    if (products.length === 0) {
      console.log('Seeding products from FakeStore API...');
      const { data } = await axios.get('https://fakestoreapi.com/products');
      
      const productsToInsert = data.map(item => ({
        id: item.id,
        title: item.title,
        price: item.price,
        description: item.description,
        category: item.category,
        image: item.image,
        rating: item.rating
      }));
      
      await Product.insertMany(productsToInsert);
      products = await Product.find({});
    }

    res.json(products);
  } catch (error) {
    next(error);
  }
};

// @desc    Fetch single product
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findOne({ id: req.params.id });

    if (product) {
      res.json(product);
    } else {
      res.status(404);
      throw new Error('Product not found');
    }
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProducts,
  getProductById,
};
