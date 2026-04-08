import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

function Cart() {
  const { cart } = useContext(CartContext);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Your Cart</h2>

      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <>
          {cart.map((item, index) => (
            <div key={index} style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "10px",
              borderBottom: "1px solid #ddd"
            }}>
              <span>{item.title}</span>
              <span>₹ {item.price}</span>
            </div>
          ))}

          <h3>
            Total: ₹ {cart.reduce((t, i) => t + i.price, 0)}
          </h3>

          <Link to="/checkout">
            <button style={{
              padding: "10px 20px",
              background: "#f0c14b",
              border: "none",
              cursor: "pointer"
            }}>
              Proceed to Checkout
            </button>
          </Link>
        </>
      )}
    </div>
  );
}

export default Cart;