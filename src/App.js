import "./App.css";
import Navbar from "./components/navbar/Navbar";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Product from "./Pages/Product";
import LoginSignup from "./Pages/LoginSignup";
import Shop from "./Pages/Shop";
import ShopCategory from "./Pages/ShopCategory";
import Cart from "./Pages/Cart";
import Footer from "./components/footer/Footer.jsx";

import men_banner from "./components/Assets/banner_mens.png";
import pants_banner from "./components/Assets/banner_women.png";
import kid_banner from "./components/Assets/banner_kids.png";

import AdminPage from "./Pages/AdminPage";
import AdminRoute from "./components/AdminRoute"; 

function AppWrapper() {
  const location = useLocation();

  // ⭐ Hide Navbar + Footer only on admin pages
  const hideNavFooter = location.pathname.startsWith("/admin");

  return (
    <>
      {!hideNavFooter && <Navbar />}

      <Routes>
        <Route path="/" element={<Shop />} />

        <Route
          path="/mens"
          element={<ShopCategory banner={men_banner} category="shirt" />}
        />

        <Route
          path="/pants"
          element={<ShopCategory banner={pants_banner} category="pants" />}
        />

        <Route
          path="/kids"
          element={<ShopCategory banner={kid_banner} category="kid" />}
        />

        <Route path="/product/:productId" element={<Product />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<LoginSignup />} />

        {/* ⭐ Protected Admin Page WITHOUT Navbar/Footer */}
        <Route
          path="/admin/*"
          element={
            <AdminRoute>
              <AdminPage />
            </AdminRoute>
          }
        />
      </Routes>

      {!hideNavFooter && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppWrapper />
    </BrowserRouter>
  );
}
