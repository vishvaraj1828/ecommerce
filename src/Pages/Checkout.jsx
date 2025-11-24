import React, { useContext, useState } from "react";
import { ShopContext } from "../context/ShopContext";

const Checkout = () => {
  const { cartItems, products, token, user } = useContext(ShopContext);

  const [address, setAddress] = useState({
    name: "",
    phone: "",
    street: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [message, setMessage] = useState("");

  // Convert cartItems to backend format
  const getCartItemsForBackend = () => {
    return Object.entries(cartItems).map(([productId, quantity]) => {
      const product = products.find((p) => p._id === productId);
      return {
        productId: product?._id || productId,   // ⭐ FIXED: now sends real MongoDB ID
        quantity,
        price: product?.new_price || 0,
      };
    });
  };

  // Calculate total amount
  const getTotalAmount = () => {
    return Object.entries(cartItems).reduce((total, [pid, qty]) => {
      const p = products.find((pr) => pr._id === pid);
      if (!p) return total;
      return total + p.new_price * qty;
    }, 0);
  };

  const placeOrder = async () => {
    if (!token) {
      setMessage("Please login first!");
      return;
    }

    const items = getCartItemsForBackend();
    const amount = getTotalAmount();

    const orderData = {
      items,
      amount,
      address,
      payment: { method: "COD" }
    };

    try {
      const res = await fetch("http://localhost:5000/api/orders/place", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`, // VERY IMPORTANT
        },
        body: JSON.stringify(orderData),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("Order placed successfully!");
      } else {
        setMessage(data.message || "Order failed!");
      }
    } catch (err) {
      setMessage("Something went wrong while placing order");
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "20px auto" }}>
      <h1>Checkout</h1>

      <h3>Shipping Address</h3>
      <input
        placeholder="Full Name"
        value={address.name}
        onChange={(e) => setAddress({ ...address, name: e.target.value })}
      />
      <input
        placeholder="Phone"
        value={address.phone}
        onChange={(e) => setAddress({ ...address, phone: e.target.value })}
      />
      <input
        placeholder="Street"
        value={address.street}
        onChange={(e) => setAddress({ ...address, street: e.target.value })}
      />
      <input
        placeholder="City"
        value={address.city}
        onChange={(e) => setAddress({ ...address, city: e.target.value })}
      />
      <input
        placeholder="State"
        value={address.state}
        onChange={(e) => setAddress({ ...address, state: e.target.value })}
      />
      <input
        placeholder="Pincode"
        value={address.pincode}
        onChange={(e) => setAddress({ ...address, pincode: e.target.value })}
      />

      <h3>Total: ₹{getTotalAmount()}</h3>

      <button
        onClick={placeOrder}
        style={{
          marginTop: "20px",
          padding: "12px",
          background: "green",
          color: "white",
          width: "100%",
        }}
      >
        Place Order (COD)
      </button>

      {message && (
        <p style={{ marginTop: "20px", color: "red", fontWeight: "bold" }}>
          {message}
        </p>
      )}
    </div>
  );
};

export default Checkout;
