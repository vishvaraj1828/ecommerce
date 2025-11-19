import React, { useContext } from "react";
import "./CartItems.css";
import { ShopContext } from "../../context/ShopContext";
import remove_icon from "../Assets/cart_cross_icon.png";

const CartItems = () => {
  const {
    cartItems,
    products,
    removeFromCart,
    getTotalCartAmount,
  } = useContext(ShopContext);

  const subtotal = getTotalCartAmount();
  const gstRate = 0.05;
  const gstAmount = subtotal * gstRate;
  const total = subtotal + gstAmount;

  const formatPrice = (price) => `$${price.toFixed(2)}`;

  const cartEntries = Object.entries(cartItems).filter(
    ([_, qty]) => qty > 0
  );

  return (
    <div className="cartitems">

      {/* Headers */}
      <div className="cartitems-format-main">
        <p>Products</p>
        <p>Title</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>
      <hr />

      {/* When cart is empty */}
      {cartEntries.length === 0 ? (
        <div className="cart-empty">
          <p>Your cart is empty 😔</p>
        </div>
      ) : (
        cartEntries.map(([productId, qty]) => {
          const product =
            products.find((p) => p._id === productId) || null;

          if (!product) return null;

          return (
            <div key={product._id}>
              <div className="cartitems-format cartitems-format-main">
                <img
                  className="carticon-product-icon"
                  src={product.image}
                  alt={product.name}
                />

                <p>{product.name}</p>

                <p>{formatPrice(product.new_price)}</p>

                <button className="cartitems-quantity">
                  {qty}
                </button>

                <p>{formatPrice(product.new_price * qty)}</p>

                <img
                  src={remove_icon}
                  alt="Remove"
                  className="cart-remove-icon"
                  onClick={() => removeFromCart(product._id)}
                />
              </div>
              <hr />
            </div>
          );
        })
      )}

      {/* Totals */}
      {cartEntries.length > 0 && (
        <div className="cartitems-down">
          <div className="cartitems-total">
            <h1>Cart Totals</h1>
            <div>
              <div className="cartitems-total-item">
                <p>Subtotal</p>
                <p>{formatPrice(subtotal)}</p>
              </div>
              <hr />

              <div className="cartitems-total-item">
                <p>G.S.T (5%)</p>
                <p>{formatPrice(gstAmount)}</p>
              </div>
              <hr />

              <div className="cartitems-total-item">
                <h3>Total</h3>
                <h3>{formatPrice(total)}</h3>
              </div>
            </div>

            <button className="checkout-btn">PROCEED TO CHECKOUT</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartItems;
