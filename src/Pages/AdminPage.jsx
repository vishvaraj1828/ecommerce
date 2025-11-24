import React from "react";
import AdminSidebar from "../components/admin/AdminSidebar";
import AdminDashboard from "../components/admin/AdminDashboard";
import AdminProducts from "../components/admin/AdminProducts";
import AdminOrders from "../components/admin/AdminOrders";
import AddProduct from "../components/admin/AddProduct";   // ✅ Add this import
import AdminUsers from "../components/admin/AdminUsers";
import { Routes, Route } from "react-router-dom";

const AdminPage = () => {
  return (
    <div className="admin-container" style={{ display: "flex" }}>
      
      {/* FIXED: sidebar stays fixed */}
      <AdminSidebar />

      {/* FIXED: content shifts correctly */}
      <div className="admin-content" style={{ 
        marginLeft: "260px", 
        padding: "20px", 
        width: "100%" 
      }}>
        <Routes>
          <Route path="/" element={<AdminDashboard />} />
          <Route path="/products" element={<AdminProducts />} />
          <Route path="/add-product" element={<AddProduct />} />   {/* ✅ Added this */}
          <Route path="/orders" element={<AdminOrders />} />
          <Route path="/users" element={<AdminUsers />} />

        </Routes>
      </div>

    </div>
  );
};

export default AdminPage;
