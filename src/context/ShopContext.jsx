import React, { createContext, useEffect, useState } from "react";

export const ShopContext = createContext(null);

const API = process.env.REACT_APP_API_URL || "http://localhost:5000";

const ShopContextProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [popular, setPopular] = useState([]);
  const [newCollections, setNewCollections] = useState([]);
  const [cartItems, setCartItems] = useState({});

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || null;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState(localStorage.getItem("token") || null);

  // ------------------------------
  // FIXED — Correct userId detection
  // ------------------------------
  const currentUserId = user && user.userId ? user.userId : null;

  /* -------------------------
        FETCH PRODUCTS
  -------------------------- */
  const fetchProducts = async () => {
    try {
      const res = await fetch(`${API}/api/products`);
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error("fetchProducts:", err);
    }
  };

  const fetchPopular = async () => {
    try {
      const res = await fetch(`${API}/api/products/popular`);
      const data = await res.json();
      setPopular(data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchNewCollections = async () => {
    try {
      const res = await fetch(`${API}/api/products/newcollections`);
      const data = await res.json();
      setNewCollections(data);
    } catch (err) {
      console.error(err);
    }
  };

  /* -------------------------
        SIGNUP
  -------------------------- */
  const signup = async ({ name, email, password }) => {
    try {
      const res = await fetch(`${API}/api/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();
      if (!res.ok) return { ok: false, message: data.message };

      return { ok: true, data };
    } catch (err) {
      return { ok: false, message: err.message };
    }
  };

  /* -------------------------
        LOGIN (USER + ADMIN)
  -------------------------- */
  const login = async ({ email, password }) => {
    try {
      const res = await fetch(`${API}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) return { ok: false, message: data.message };

      // Save login data
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data));
      setToken(data.token);
      setUser(data);

      await loadCartForUser(data.userId);

      return { ok: true, isAdmin: data.isAdmin };
    } catch (err) {
      return { ok: false, message: err.message };
    }
  };

  /* -------------------------
        LOGOUT
  -------------------------- */
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken(null);
    setUser(null);
    setCartItems({});
  };

  /* -------------------------
        FIXED LOAD CART
  -------------------------- */
  const loadCartForUser = async (userId) => {
    if (!userId) return; // Prevent /undefined API calls

    try {
      const res = await fetch(`${API}/api/cart/${userId}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });

      const data = await res.json();

      if (!data?.cartItems) {
        setCartItems({});
        return;
      }

      const map = {};
      data.cartItems.forEach((item) => {
        const pid = item.productId?._id || item.productId;
        map[pid] = item.quantity;
      });

      setCartItems(map);
    } catch (err) {
      console.error("loadCartForUser ERROR:", err);
    }
  };

  /* -------------------------
        PERSIST CART
  -------------------------- */
  const persistCartForUser = async (
    userId = currentUserId,
    cart = cartItems
  ) => {
    if (!userId || !token) return;

    try {
      await fetch(`${API}/api/cart/${userId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ cart }),
      });
    } catch (err) {
      console.error("persistCartForUser:", err);
    }
  };

  /* -------------------------
        ADD / REMOVE CART
  -------------------------- */
  const addToCart = (productId, qty = 1) => {
    const pid = productId.toString();

    setCartItems((prev) => {
      const updated = { ...prev, [pid]: (prev[pid] || 0) + qty };
      persistCartForUser(currentUserId, updated);
      return updated;
    });
  };

  const removeFromCart = (productId, qty = 1) => {
    const pid = productId.toString();

    setCartItems((prev) => {
      const updated = { ...prev };
      const newQty = (prev[pid] || 0) - qty;

      if (newQty <= 0) delete updated[pid];
      else updated[pid] = newQty;

      persistCartForUser(currentUserId, updated);
      return updated;
    });
  };

  const clearCart = () => {
    setCartItems({});
    persistCartForUser(currentUserId, {});
  };

  const getTotalCartAmount = () => {
    return Object.entries(cartItems).reduce((total, [pid, qty]) => {
      const product = products.find((p) => p._id === pid);
      return product ? total + product.new_price * qty : total;
    }, 0);
  };

  const getTotalCartItems = () =>
    Object.values(cartItems).reduce((a, b) => a + b, 0);

  /* -------------------------
        FIXED useEffect
  -------------------------- */
  useEffect(() => {
    fetchProducts();
    fetchPopular();
    fetchNewCollections();
  }, []);

  useEffect(() => {
    if (user && user.userId) {
      loadCartForUser(user.userId);
    }
  }, [user]);

  const value = {
    products,
    popular,
    newCollections,

    user,
    token,
    signup,
    login,
    logout,

    cartItems,
    addToCart,
    removeFromCart,
    clearCart,

    getTotalCartAmount,
    getTotalCartItems,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
};

export default ShopContextProvider;
