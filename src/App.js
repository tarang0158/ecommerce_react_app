import React, { useContext } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import ProductList from "./components/ProductList";
import ProductDetail from "./components/ProductDetail";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import { CartContext } from "./context/CartContext";

function App() {
  const { cart } = useContext(CartContext);

  return (
    <Router>

      {/* Navbar */}
      <nav style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 30px",
        background: "#131921",
        color: "white"
      }}>
        <h2>E-Shop</h2>

        <div>
          <Link to="/" style={{ margin: "10px", color: "white", textDecoration: "none" }}>
            Home
          </Link>

          <Link to="/cart" style={{ margin: "10px", color: "white", textDecoration: "none" }}>
            Cart ({cart.length})
          </Link>
        </div>
      </nav>

      {/* Pages */}
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
      </Routes>

    </Router>
  );
}

export default App;