const mongoose = require('mongoose');

const productSchema = mongoose.Schema(
  {
    id: {
      type: Number,
      required: true,
      unique: true,
    },
    title: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    rating: {
      rate: { type: Number, default: 0 },
      count: { type: Number, default: 0 }
    }
  },
  {
    timestamps: true,
  }
);

// To ensure frontend gets `id` it expects from typical _id if needed, but we already have `id`
productSchema.set('toJSON', {
  transform: (document, returnedObject) => {
    // returnedObject.id is already there from our schema, but just in case
    delete returnedObject._id;
    delete returnedObject.__v;
  }
});

const Product = mongoose.model('Product', productSchema);

module.exports = Product;
