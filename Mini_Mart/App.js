import React, { useEffect, useState } from "react";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import "./styles.css";

const url = "https://codescriby.com/api/learning/products";
const storageKey = "codescriby-mini-mart-cart";

function restoreCart() {
  try {
    const saved = localStorage.getItem(storageKey);
    const data = saved ? JSON.parse(saved) : [];

    return Array.isArray(data) ? data : [];
  } catch (err) {
    return [];
  }
}

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState(restoreCart);
  const [message, setMessage] = useState("");

  async function loadProducts() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Request unsuccessful.");
      }

      const data = await response.json();
      setProducts(data);
    } catch (err) {
      setError("Unable to load products. Please try again.");
    }

    setLoading(false);
  }

  useEffect(() => {
    loadProducts();
  }, []);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(cart));
  }, [cart]);

  const visibleProducts = products.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === "All" || product.category === category)
  );

  function addProduct(product) {
    setMessage("");

    if (product.stock <= 0) {
      return;
    }

    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);

      if (existing) {
        if (existing.quantity >= product.stock) {
          return prev;
        }

        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prev, { ...product, quantity: 1 }];
    });
  }

  function decreaseQuantity(id) {
    setCart(prev => prev.map(item =>
      item.id === id
        ? { ...item, quantity: Math.max(1, item.quantity - 1) }
        : item
    ));
  }

  function removeProduct(id) {
    setCart(prev => prev.filter(item => item.id !== id));
  }

  function checkout() {
    if (cart.length === 0) return;

    setCart([]);
    setMessage("Order placed!");
  }

  return (
    <main>
      <header className="store">
        <h1>MINI MART</h1>
        <p>Goods for your everyday adventures.</p>
      </header>

      <div className="shop">
        <section
          className="catalog"
          aria-labelledby="catalog-heading"
        >
          <h2 id="catalog-heading">Products</h2>

          <label htmlFor="search">Search products</label>
          <input
            id="search"
            value={search}
            onChange={event => setSearch(event.target.value)}
            placeholder="Find a product"
          />

          <label htmlFor="category">Category</label>
          <select
            id="category"
            value={category}
            onChange={event => setCategory(event.target.value)}
          >
            <option value="All">All categories</option>
            <option>Electronics</option>
            <option>Home</option>
            <option>Stationery</option>
            <option>Accessories</option>
          </select>

          {loading && <p role="status">Loading products...</p>}

          {error && (
            <div className="error">
              <p role="alert">{error}</p>
              <button onClick={loadProducts}>Retry</button>
            </div>
          )}

          {!loading && !error && (
            <ProductList
              products={visibleProducts}
              cart={cart}
              onAdd={addProduct}
            />
          )}
        </section>

        <Cart
          cart={cart}
          onAdd={addProduct}
          onDecrease={decreaseQuantity}
          onRemove={removeProduct}
          onCheckout={checkout}
          message={message}
        />
      </div>
    </main>
  );
}
