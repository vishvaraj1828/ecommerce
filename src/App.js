import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Navbar
import Navbar from "./components/navbar/Navbar";

// Pages
import Shop from "./Pages/Shop";
import ShopCategory from "./Pages/ShopCategory";
import Product from "./Pages/Product";
import Cart from "./Pages/Cart";
import LoginSignup from "./Pages/LoginSignup";

// Footer
import Footer from "./components/footer/Footer.jsx";

// Category Banners
import men_banner from "./components/Assets/banner_mens.png";
import women_banner from "./components/Assets/banner_women.png";
import kid_banner from "./components/Assets/banner_kids.png";

// Dashboard
import DashboardLayout from "./components/Dashboard/DashboardLayout.jsx";
import DashboardOverview from "./components/Dashboard/DashboardOverview.jsx";
import ProductsManagement from "./components/Dashboard/ProductsManagement.jsx";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* Home */}
        <Route path="/" element={<Shop />} />

        {/* Shirts */}
        <Route
          path="/mens"
          element={<ShopCategory banner={men_banner} category="men" />}
        />

        {/* Pants – men category */}
        <Route
          path="/pants"
          element={<ShopCategory banner={women_banner} category="men" />}
        />

        {/* Kids */}
        <Route
          path="/kids"
          element={<ShopCategory banner={kid_banner} category="kid" />}
        />

        {/* Product Details */}
        <Route path="/product/:productId" element={<Product />} />

        {/* Cart */}
        <Route path="/cart" element={<Cart />} />

        {/* Login */}
        <Route path="/login" element={<LoginSignup />} />

        {/* Admin Dashboard */}
        <Route path="/admin" element={<DashboardLayout />}>
          <Route index element={<DashboardOverview />} />
          <Route path="products" element={<ProductsManagement />} />
        </Route>
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
