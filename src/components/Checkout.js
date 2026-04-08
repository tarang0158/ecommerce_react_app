import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Checkout() {
  const { cart } = useContext(CartContext);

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

      <button onClick={() => alert("Order Placed Successfully!")}>
        Place Order
      </button>
    </div>
  );
}

export default Checkout;