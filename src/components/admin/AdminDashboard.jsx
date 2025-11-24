import React, { useEffect, useState } from "react";
import "./CSS/AdminDashboard.css";

const API = process.env.REACT_APP_API_URL || "http://localhost:5000";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    users: 0,
    products: 0,
    orders: 0,
  });

  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  // =======================
  // FETCH DASHBOARD DATA
  // =======================
  const loadDashboard = async () => {
    try {
      const headers = {
        "Authorization": `Bearer ${token}`,
      };

      // --- Fetch Users Count ---
      const usersRes = await fetch(`${API}/api/users/count`, { headers });
      const users = await usersRes.json();

      // --- Fetch Products ---
      const productsRes = await fetch(`${API}/api/products`, { headers });
      const products = await productsRes.json();

      // --- Fetch Orders Count ---
      const ordersCountRes = await fetch(`${API}/api/orders/count`, { headers });
      const ordersCount = await ordersCountRes.json();

      // --- Fetch Recent Orders ---
      const recentOrdersRes = await fetch(`${API}/api/orders/recent`, { headers });
      const recentOrdersData = await recentOrdersRes.json();

      // --- Set Dashboard Stats ---
      setStats({
        users: users.count || 0,
        products: products.length || 0,
        orders: ordersCount.count || 0,
      });

      setRecentOrders(recentOrdersData);
    } catch (err) {
      console.error("Dashboard error:", err);
    }

    setLoading(false);
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  if (loading) return <div className="loading">Loading Dashboard...</div>;

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>
      <p>Overview of store performance</p>

      {/* ====== STAT CARDS ====== */}
      <div className="admin-stats">
        <div className="stat-card">
          <h2>{stats.users}</h2>
          <p>Total Users</p>
        </div>

        <div className="stat-card">
          <h2>{stats.products}</h2>
          <p>Total Products</p>
        </div>

        <div className="stat-card">
          <h2>{stats.orders}</h2>
          <p>Total Orders</p>
        </div>
      </div>

      {/* ======= RECENT ORDERS ======= */}
      <h2 className="recent-title">Recent Orders</h2>

      <table className="recent-orders">
        <thead>
          <tr>
            <th>User</th>
            <th>Total Amount</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {recentOrders.length === 0 ? (
            <tr><td colSpan={4}>No orders found.</td></tr>
          ) : (
            recentOrders.map((order) => (
              <tr key={order._id}>
                <td>{order.user?.email || "Unknown"}</td>
                <td>₹ {order.totalAmount}</td>
                <td>{order.status}</td>
                <td>{order.createdAt?.slice(0, 10)}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default AdminDashboard;
