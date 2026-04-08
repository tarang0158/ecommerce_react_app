import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("https://fakestoreapi.com/products")
      .then(res => setProducts(res.data));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Products</h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
        gap: "20px"
      }}>
        {products.map(product => (
          <div key={product.id} style={{
            border: "1px solid #ddd",
            padding: "15px",
            borderRadius: "10px",
            textAlign: "center",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
          }}>
            <img src={product.image} alt="" style={{ height: "150px" }} />
            <h4>{product.title.substring(0, 30)}...</h4>
            <h3>₹ {product.price}</h3>

            <Link to={`/product/${product.id}`}>
              <button style={{
                padding: "8px 15px",
                background: "#007bff",
                color: "white",
                border: "none",
                borderRadius: "5px"
              }}>
                View
              </button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;