import { useSelector, useDispatch } from "react-redux";
import { removeItem, clearCart } from "../store/cartSlice";

function CartPage({ onBack }) {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="cart-page">
      <div className="cart-top">
        <h2>Shopping Cart ({cart.length} items)</h2>
        <button className="btn-back" onClick={onBack}>← Continue Shopping</button>
      </div>

      {cart.length === 0 ? (
        <div className="empty">Your cart is empty. <button className="btn-add" onClick={onBack}>Shop Now</button></div>
      ) : (
        <div className="cart-layout">
          {/* Cart Items */}
          <div className="cart-items">
            {cart.map((item, index) => (
              <div key={`${item.id}-${index}`} className="cart-item">
                <img src={item.image} alt={item.title} className="cart-item-img" />
                <div className="cart-item-info">
                  <h4>{item.title}</h4>
                  <p className="muted">{item.category}</p>
                </div>
                <span className="cart-item-price">${item.price}</span>
                <button
                  className="btn-remove"
                  onClick={() => dispatch(removeItem(item.id))}
                >
                  Remove
                </button>
              </div>
            ))}

            <button className="btn-clear" onClick={() => dispatch(clearCart())}>
              Clear Cart
            </button>
          </div>

          {/* Order Summary */}
          <div className="cart-summary">
            <h3>Order Summary</h3>
            <div className="summary-line">
              <span>Items ({cart.length})</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="summary-line">
              <span>Shipping</span>
              <span>FREE</span>
            </div>
            <hr />
            <div className="summary-line total">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button className="btn-checkout">Proceed to Checkout</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CartPage;
