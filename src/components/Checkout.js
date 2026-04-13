import React, { useContext } from "react";
import axios from "axios";
import { CartContext } from "../context/CartContext";

function Checkout() {
  const { cart } = useContext(CartContext);

  const placeOrder = async () => {
    if (cart.length === 0) {
      alert("Cart is empty");
      return;
    }
    try {
      const totalPrice = cart.reduce((total, item) => total + item.price, 0);
      const res = await axios.post("/api/orders", {
        orderItems: cart,
        totalPrice
      });
      alert(`Order Placed Successfully! Status: ${res.data.status}`);
    } catch (error) {
      console.error("Error placing order", error);
      alert("Failed to place order.");
    }
  };

  return (
    <div>
      <h2>Checkout</h2>

      <h3>Items:</h3>
      {cart.map((item, index) => (
        <p key={index}>
          {item.title} - ₹ {item.price}
        </p>
      ))}

      <h3>
        Total: ₹{" "}
        {cart.reduce((total, item) => total + item.price, 0)}
      </h3>

      <button onClick={placeOrder}>
        Place Order
      </button>
    </div>
  );
}

export default Checkout;