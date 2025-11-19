import React, { useEffect, useState, useContext } from "react";
import { ShopContext } from "../../context/ShopContext";

const API = process.env.REACT_APP_API_URL;

const DashboardOverview = () => {
  const { token } = useContext(ShopContext);

  const [stats, setStats] = useState({
    totalRevenue: 0,
    totalOrders: 0,
    totalProducts: 0,
    totalCustomers: 0,
    monthlyGrowth: 0,
  });

  const [recentOrders, setRecentOrders] = useState([]);

  // ------------------------------------
  // FETCH STATISTICS FROM BACKEND
  // ------------------------------------
  const fetchDashboardStats = async () => {
    try {
      const res = await fetch(`${API}/api/orders/stats`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      setStats(data);
    } catch (err) {
      console.error("Stats fetch error:", err);
    }
  };

  // ------------------------------------
  // FETCH RECENT ORDERS
  // ------------------------------------
  const fetchRecentOrders = async () => {
    try {
      const res = await fetch(`${API}/api/orders/recent`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      setRecentOrders(data);
    } catch (err) {
      console.error("Recent orders error:", err);
    }
  };

  useEffect(() => {
    fetchDashboardStats();
    fetchRecentOrders();
  }, []);

  return (
    <div className="dashboard-overview">
      <h1>Dashboard Overview</h1>

      {/* Stats Grid */}
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Revenue</h3>
          <p className="stat-number">${stats.totalRevenue.toLocaleString()}</p>
          <span className="stat-growth">+{stats.monthlyGrowth}% this month</span>
        </div>

        <div className="stat-card">
          <h3>Total Orders</h3>
          <p className="stat-number">{stats.totalOrders}</p>
        </div>

        <div className="stat-card">
          <h3>Products</h3>
          <p className="stat-number">{stats.totalProducts}</p>
        </div>

        <div className="stat-card">
          <h3>Customers</h3>
          <p className="stat-number">{stats.totalCustomers}</p>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="dashboard-section">
        <h2>Recent Orders</h2>
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {recentOrders.map((order) => (
              <tr key={order._id}>
                <td>#ORDER-{order._id.slice(-4).toUpperCase()}</td>
                <td>{order.user?.name || "Unknown"}</td>
                <td>{order.createdAt?.split("T")[0]}</td>
                <td>${order.totalAmount}</td>
                <td>
                  <span className={`status ${order.status}`}>
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Quick Actions */}
      <div className="dashboard-section">
        <h2>Quick Actions</h2>
        <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
          <button className="btn-primary">Add New Product</button>
          <button className="btn-success">View All Orders</button>
          <button className="btn-primary">Generate Report</button>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;
