import React, { useContext } from "react";
import "./Navbar.css";
import cart_icon from "../Assets/cart_icon.png";
import { Link, useLocation } from "react-router-dom";
import { ShopContext } from "../../context/ShopContext";

const Navbar = () => {
  const { user, logout, getTotalCartItems } = useContext(ShopContext);
  const location = useLocation();

  const active = (path) => (location.pathname === path ? <hr /> : null);

  return (
    <div className="navbar" style={{ backgroundColor: "aqua" }}>
      
      {/* Logo */}
      <div className="nav-logo">
        <p>Santhiya Collections</p>
      </div>

      {/* Menu */}
      <ul className="nav-menu">
        <li>
          <Link to="/">Home</Link>
          {active("/")}
        </li>

        <li>
          <Link to="/mens">Shirt</Link>
          {active("/mens")}
        </li>

        <li>
          <Link to="/womens">Pants</Link>
          {active("/womens")}
        </li>

        <li>
          <Link to="/kids">Children</Link>
          {active("/kids")}
        </li>
      </ul>

      {/* Right Section */}
      <div className="nav-login-cart">

        {/* User Login / Logout */}
        {!user ? (
          <Link to="/login">
            <button>Login</button>
          </Link>
        ) : (
          <div className="nav-user-controls">
            <span className="nav-username">
              Hello, {user.name || "User"}
            </span>

            <button onClick={logout} className="logout-btn">
              Logout
            </button>
          </div>
        )}

        {/* Cart */}
        <Link to="/cart">
          <img src={cart_icon} alt="Cart" />
        </Link>

        <div className="nav-cart-count">
          {getTotalCartItems()}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
