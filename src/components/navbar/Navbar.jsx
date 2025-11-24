import React, { useContext, useState, useEffect } from "react";
import "./Navbar.css";
import cart_icon from "../Assets/cart_icon.png";
import { Link, useLocation } from "react-router-dom";
import { ShopContext } from "../../context/ShopContext";

const Navbar = () => {

  const { user, logout, getTotalCartItems } = useContext(ShopContext);
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  // ACTIVE MENU INDICATOR
  const active = (path) =>
    location.pathname === path ? <hr className="active-line" /> : null;

  const isAdmin = user?.isAdmin === true;

  // ⭐ ADD SCROLL SHADOW EFFECT
  useEffect(() => {
    const handleScroll = () => {
      const navbar = document.querySelector(".navbar");

      if (window.scrollY > 10) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="navbar">

      {/* LOGO */}
      <div className="nav-logo">
        <Link to="/" style={{ textDecoration: "none" }}>
          <p>Santhiya Collections</p>
        </Link>
      </div>

      {/* MENU (HIDDEN FOR ADMIN) */}
      {!isAdmin && (
        <ul className={`nav-menu ${menuOpen ? "show" : ""}`}>
          <li>
            <Link to="/">Home</Link>
            {active("/")}
          </li>
          <li>
            <Link to="/mens">Shirt</Link>
            {active("/mens")}
          </li>
          <li>
            <Link to="/pants">Pants</Link>
            {active("/pants")}
          </li>
          <li>
            <Link to="/kids">Children</Link>
            {active("/kids")}
          </li>
        </ul>
      )}

      {/* RIGHT SIDE */}
      <div className="nav-login-cart">

        {/* ADMIN SECTION */}
        {isAdmin && (
          <>
            <span className="nav-username">Hello, Admin</span>
            <button className="logout-btn" onClick={logout}>
              Logout
            </button>
          </>
        )}

        {/* USER SECTION */}
        {!isAdmin && (
          <>
            {!user ? (
              <Link to="/login">
                <button className="login-btn">Login</button>
              </Link>
            ) : (
              <div className="nav-user-controls">
                <span className="nav-username">Hello, {user.name}</span>
                <button className="logout-btn" onClick={logout}>
                  Logout
                </button>
              </div>
            )}

            {/* CART */}
            <Link to="/cart" className="cart-wrapper">
              <img src={cart_icon} alt="Cart" className="cart-icon" />
              <span className="nav-cart-count">{getTotalCartItems()}</span>
            </Link>
          </>
        )}
      </div>

      {/* HAMBURGER MENU */}
      {!isAdmin && (
        <div
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <div></div>
          <div></div>
          <div></div>
        </div>
      )}

    </nav>
  );
};

export default Navbar;
