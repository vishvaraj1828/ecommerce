import React, { useEffect, useState } from "react";

const API = process.env.REACT_APP_API_URL || "http://localhost:5000";

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  // Load orders
  const loadOrders = async () => {
    try {
      const res = await fetch(`${API}/api/orders`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      setOrders(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Orders error:", err);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadOrders();
  }, []);

  // Update order status
  const updateStatus = async (id, status) => {
    try {
      const res = await fetch(`${API}/api/orders/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });

      if (res.ok) {
        loadOrders();
      } else {
        alert("Failed to update order");
      }
    } catch (err) {
      console.error("Update status error:", err);
    }
  };

  return (
    <div className="admin-dashboard">
      <h1>Orders</h1>

      {loading ? (
        <p>Loading orders...</p>
      ) : orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <table className="recent-orders">
          <thead>
            <tr>
              <th>User</th>
              <th>Items</th>
              <th>Total</th>
              <th>Status</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((o) => (
              <tr key={o._id}>
                <td>{o.user?.email || "Unknown"}</td>

                <td>
                  {o.items?.map((i, idx) => (
                    <div key={idx}>
                      {i.quantity} × {i.productId?.name || "Product"}
                    </div>
                  ))}
                </td>

                <td>₹ {o.totalAmount}</td>
                <td>{o.status}</td>

                <td>{o.createdAt?.slice(0, 10)}</td>

                <td>
                  <select
                    value={o.status}
                    onChange={(e) => updateStatus(o._id, e.target.value)}
                    style={{
                      padding: 6,
                      borderRadius: 6,
                    }}
                  >
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminOrders;
