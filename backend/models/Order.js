const mongoose = require('mongoose');

const orderSchema = mongoose.Schema(
  {
    orderItems: [
      {
        id: { type: Number, required: true },
        title: { type: String, required: true },
        price: { type: Number, required: true },
        image: { type: String, required: false },
      }
    ],
    totalPrice: {
      type: Number,
      required: true,
      default: 0.0,
    },
    status: {
      type: String,
      required: true,
      default: 'Placed',
    }
  },
  {
    timestamps: true,
  }
);

orderSchema.set('toJSON', {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString();
    delete returnedObject._id;
    delete returnedObject.__v;
  }
});

const Order = mongoose.model('Order', orderSchema);

module.exports = Order;
