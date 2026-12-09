import { useState, useEffect } from "react";
import { NavBar } from "./Components/Navbar";
import { Shop } from "./Pages/Shop";
import { Route, Routes } from "react-router-dom";
import { Home } from "./Pages/Home";
import { Cart } from "./Pages/Cart";

export default function App() {
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const cartCount = cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0);
  const orderTotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  useEffect(() => {
    let ignore = false;

    async function fetchData() {
      setLoading(true);
      try {
        const response = await fetch('https://fakestoreapi.com/products');
        if (!response.ok) {
          throw new Error(`Could not fetch products! Status: ${response.status}`);
        }

          const data = await response.json();
          
          
        if (!ignore) {
          setProducts(data);
          setError(null);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message);
          setProducts([]);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }
    fetchData();
    return () => {
      ignore = true;
    };
  }, []);

  function addToCart(item, quantityToAdd=1) {
    setCartItems(prevItems => {
      const exists = prevItems.find(p => p.id === item.id);
      if (exists) {
        return prevItems.map(p =>
          p.id === item.id ? {...p, quantity: (p.quantity + quantityToAdd)} : p
        );
      }
      return [...prevItems, {...item, quantity: quantityToAdd}]
    });
  }
  function handleIncrement(id) {
    setCartItems(prev =>
      prev.map(item =>
        item.id === id ? {...item, quantity: item.quantity + 1} : item
      )
    );
  }

  function handleDecrement(id) {
    setCartItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, quantity: item.quantity - 1} : item
      )
      .filter(item => item.quantity > 0)
    );
  }

  function handleRemove(id) {
    setCartItems(prev => prev.filter(item => item.id !== id));
  }

  return (
    <div className="app-shell">
      <NavBar cartCount={cartCount} />
      <main className="main-viewport">
        {loading && (
          <div className="feedback-container">
            <div className="spinner"></div>
            <p className="feedback-text">Fetching latest products...</p>
          </div>
        )}
        {error && (
          <div className="feedback-container">
            <div className="error-box">
              <span className="error-symbol">⚠️</span>
              <h2>Unable to load store</h2>
              <p>{error}</p>
              <button
                type="button"
                className="retry-button"
                onClick={() => window.location.reload}
              >
                Try Again
              </button>
            </div>
          </div>
        )}
        {!loading && !error && (
          <Routes>
          <Route index path="/" element={<Home products={products} />} />
          <Route path="/shop" element={<Shop onClick={addToCart} products={products} />} />
          <Route path="/cart" element={<Cart cartItems={cartItems} orderTotal={orderTotal} onDecrement={handleDecrement} onIncrement={handleIncrement} onRemove={handleRemove} />} />
        </Routes>
        )}
      </main>
      <footer className="store-footer">
        <p>© {new Date().getFullYear()} FakeShop Inc. All rights reserved.</p>
        <div className="footer-links">
          <span>Privacy Policy</span>
          <span>•</span>
          <span>Terms of Service</span>
          <span>•</span>
          <span>Suppport</span>
        </div>
      </footer>
    </div>
  )

}