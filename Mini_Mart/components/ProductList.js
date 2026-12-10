import React from "react";

export default function ProductList({ products, cart, onAdd }) {
  if (products.length === 0) {
    return <p>No products found.</p>;
  }

  return (
    <ul className="shelf" aria-label="Product list">
      {products.map(product => {
        const cartItem = cart.find(item => item.id === product.id);
        const quantity = cartItem ? cartItem.quantity : 0;

        return (
          <li key={product.id}>
            <div>
              <h3>{product.name}</h3>
              <p className="category">{product.category}</p>
              <p className="price">${product.price.toFixed(2)}</p>
              <p className="stock">In stock: {product.stock}</p>
            </div>
            <button
              aria-label={`Add ${product.name}`}
              disabled={quantity >= product.stock}
              onClick={() => onAdd(product)}
            >
              {product.stock === 0 ? "Sold out" : "Add"}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
