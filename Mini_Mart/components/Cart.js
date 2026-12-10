import React from "react";

export default function Cart({
  cart = [],
  onAdd,
  onDecrease,
  onRemove,
  onCheckout,
  message
}) {
  const itemCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <section className="cart" aria-labelledby="cart-heading">
      <h2 id="cart-heading">Your cart</h2>

      {cart.length === 0 && <p>Your cart is empty.</p>}

      <ul aria-label="Cart items">
        {cart.map(item => (
          <li key={item.id}>
            <strong>{item.name}</strong>
            <p>Quantity: {item.quantity}</p>

            <div className="controls">
              <button
                aria-label={`Decrease quantity of ${item.name}`}
                disabled={item.quantity <= 1}
                onClick={() => onDecrease(item.id)}
              >
                -
              </button>

              <button
                aria-label={`Increase quantity of ${item.name}`}
                disabled={item.quantity >= item.stock}
                onClick={() => onAdd(item)}
              >
                +
              </button>

              <button
                aria-label={`Remove ${item.name}`}
                onClick={() => onRemove(item.id)}
              >
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="receipt">
        <p>Items: {itemCount}</p>
        <p className="total">Total: ${total.toFixed(2)}</p>
      </div>

      <button
        className="checkout"
        disabled={cart.length === 0}
        onClick={onCheckout}
      >
        Checkout
      </button>

      <p className="demo">
        Practice checkout. No payment is taken.
      </p>

      {message && (
        <p className="confirmation" role="status">
          {message}
        </p>
      )}
    </section>
  );
}
