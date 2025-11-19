import React, { useContext } from "react";
import { ShopContext } from "../../context/ShopContext";
import { Link, Outlet, useNavigate, useLocation } from "react-router-dom";
import "./Dashboard.css";

const DashboardLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Load user and token from ShopContext
  const { user, logout } = useContext(ShopContext);

  const isAdmin = user?.isAdmin === true; // backend-admin

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // ----------------------------------------
  // BLOCK NON-ADMIN USERS
  // ----------------------------------------
  if (!isAdmin) {
    return (
      <div className="admin-auth-required">
        <h2>Admin Access Required</h2>
        <p>You must be an admin to access this dashboard.</p>
        <button className="btn-primary" onClick={() => navigate("/login")}>
          Go to Login
        </button>
      </div>
    );
  }

  const isActive = (path) => {
    return (
      location.pathname === path ||
      location.pathname.startsWith(path + "/")
    );
  };

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <div className="dashboard-sidebar">
        <div className="sidebar-header">
          <h2>Admin Panel</h2>
        </div>

        <nav className="sidebar-nav">
          <ul>
            <li>
              <Link
                to="/admin"
                className={isActive("/admin") && location.pathname === "/admin" ? "active" : ""}
              >
                Overview
              </Link>
            </li>

            <li>
              <Link
                to="/admin/products"
                className={isActive("/admin/products") ? "active" : ""}
              >
                Products
              </Link>
            </li>

            <li>
              <Link
                to="/admin/orders"
                className={isActive("/admin/orders") ? "active" : ""}
              >
                Orders
              </Link>
            </li>

            <li>
              <Link
                to="/admin/customers"
                className={isActive("/admin/customers") ? "active" : ""}
              >
                Customers
              </Link>
            </li>

            <li>
              <Link
                to="/admin/analytics"
                className={isActive("/admin/analytics") ? "active" : ""}
              >
                Analytics
              </Link>
            </li>

            <li>
              <button onClick={handleLogout} className="logout-btn">
                Logout
              </button>
            </li>
          </ul>
        </nav>
      </div>

      {/* Main Content */}
      <div className="dashboard-main">
        <div className="dashboard-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
