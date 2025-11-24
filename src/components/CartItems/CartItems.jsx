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
    user,
    token
  } = useContext(ShopContext);

  const API = process.env.REACT_APP_API_URL || "http://localhost:5000";

  const subtotal = getTotalCartAmount();
  const gstRate = 0.05;
  const gstAmount = subtotal * gstRate;
  const total = subtotal + gstAmount;

  const formatPrice = (price) => `$${price.toFixed(2)}`;

  const cartEntries = Object.entries(cartItems).filter(
    ([_, qty]) => qty > 0
  );

  /* ----------------------------------------------------------------
      PLACE ORDER (FIXED ENDPOINT)
  ---------------------------------------------------------------- */
  const placeOrder = async () => {
    if (!user) {
      alert("Please login to place an order");
      return;
    }

    // Build items
    const items = Object.entries(cartItems)
      .filter(([_, qty]) => qty > 0)
      .map(([productId, qty]) => {
        const product = products.find((p) => p._id === productId);
        if (!product) return null;

        return {
          productId,
          quantity: qty,
          price: product.new_price,
        };
      })
      .filter(Boolean);

    const body = {
      items,
      amount: total,
      address: { street: "N/A", city: "N/A", zip: "000000" },
      payment: { method: "COD" },
    };

    try {
      // ✅ FIXED: Correct backend route
      const res = await fetch(`${API}/api/orders/place`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Order failed!");
        return;
      }

      alert("Order placed successfully!");
    } catch (err) {
      alert("Order failed!");
    }
  };

  return (
    <div className="cartitems">

      <div className="cartitems-format-main">
        <p>Products</p>
        <p>Title</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>
      <hr />

      {cartEntries.length === 0 ? (
        <div className="cart-empty">
          <p>Your cart is empty 😔</p>
        </div>
      ) : (
        cartEntries.map(([productId, qty]) => {
          const product = products.find((p) => p._id === productId);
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

            {/* FINAL ORDER BUTTON */}
            <button className="checkout-btn" onClick={placeOrder}>
              PROCEED TO CHECKOUT
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartItems;
