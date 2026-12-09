import { Link } from "react-router-dom";

export function Cart({ cartItems, onRemove, onIncrement, onDecrement, orderTotal=0}) {
  if (cartItems.length === 0) {
    return (
      <div className="cart-page empty-cart">
        <div className="empty-cart-card">
          <span className="empty-icon">🛒</span>
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added any items yet.</p>
          <Link to="/shop" className="continue-shopping-btn">Start Shopping →</Link>
        </div>
      </div>
    );
  }
  return (
    <div>
      <div className="cart-header">
        <h1>Order Summary</h1>
        <p>{cartItems.length} unique item{cartItems.length > 1 ? "s" : ""}</p>
      </div>
      
      <div className="cart-content">
        <ul>
          {cartItems.map(item => (
            <li className="cart-item" key={item.id}>
              <div className="cart-item-image">
                <img
                  src={item.image}
                  alt={item.title}
                />
              </div>
              <div className="cart-item-details">
                <h3 title={item.title}>{item.title}</h3>
                <p className="unit-price">${item.price.toFixed(2)}</p>
              </div>
              <div className="item-quantity">
                <button type="button" onClick={() => onDecrement(item.id)} aria-label="Decrease quantity">-</button>
                <span>{item.quantity}</span>
                <button type="button" onClick={() => onIncrement(item.id)} aria-label="Increase quantity">+</button>
              </div>
              <div className="item-subtotal">
                ${(item.price * item.quantity).toFixed(2)}
              </div>
              <button type="button" onClick={() => onRemove(item.id)} aria-label="Remove item">X</button>
              
            </li>
          ))}
        </ul>

        <div className="total-container">
          <div className="total-row">
            <span>Subtotal</span>
            <span>${(orderTotal || 0).toFixed(2)}</span>
          </div>
          <div className="total-row">
            <span>Shipping</span>
            <span className="free-shipping">FREE</span>
          </div>
          <hr className="divider" />
          <div className="total-row grand-total">
            <h3>Total Amount</h3>
            <h3>${(orderTotal || 0).toFixed(2)}</h3>
          </div>

          <button
            type="button"
            className="checkout-btn"
            onClick={() => alert('Ready to checkout! (Mock project complete)')}>
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}