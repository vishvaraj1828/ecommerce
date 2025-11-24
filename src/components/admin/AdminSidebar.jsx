import React, { useContext } from "react";
import { Link } from "react-router-dom";   // ⭐ Needed for links
import { ShopContext } from "../../context/ShopContext";
import "./CSS/AdminSidebar.css";

const AdminSidebar = () => {
  const { logout } = useContext(ShopContext);

  return (
    <div className="admin-sidebar">
      <h2 className="title">ADMIN PANEL</h2>

      <ul className="menu">
        <li><Link to="/admin">Dashboard</Link></li>
        <li><Link to="/admin/products">Products</Link></li>
        <li><Link to="/admin/add-product">Add Product</Link></li>
        <li><Link to="/admin/orders">Orders</Link></li>
        <li><Link to="/admin/users">Users</Link></li>
      </ul>

      <button className="logout-btn" onClick={logout}>
        Logout
      </button>
    </div>
  );
};

export default AdminSidebar;
