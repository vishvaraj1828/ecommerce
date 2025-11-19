import React, { createContext, useEffect, useState } from "react";

export const ShopContext = createContext(null);

const API = process.env.REACT_APP_API_URL || "http://localhost:5000";

const ShopContextProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState({});
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || null;
    } catch {
      return null;
    }
  });
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [isLoadingProducts, setIsLoadingProducts] = useState(false);

  const currentUserId = user?.userId || "guest";

  /* --------------------------------------------------
     PRODUCTS FETCH
  --------------------------------------------------*/
  const fetchProducts = async () => {
    setIsLoadingProducts(true);
    try {
      const res = await fetch(`${API}/api/products`);
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error("fetchProducts:", err);
    }
    setIsLoadingProducts(false);
  };

  /* --------------------------------------------------
     AUTH
  --------------------------------------------------*/

  const signup = async ({ name, email, password }) => {
    try {
      const res = await fetch(`${API}/api/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      return { ok: true, data };
    } catch (err) {
      return { ok: false, message: err.message };
    }
  };

  const login = async ({ email, password }) => {
    try {
      const res = await fetch(`${API}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data));
      setToken(data.token);
      setUser(data);

      await loadCartForUser(data.userId);
      return { ok: true };
    } catch (err) {
      return { ok: false, message: err.message };
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken(null);
    setUser(null);
    setCartItems({});
  };

  /* --------------------------------------------------
     CART LOAD & SAVE
  --------------------------------------------------*/

  const loadCartForUser = async (userId = currentUserId) => {
    try {
      const res = await fetch(`${API}/api/cart/${userId}`);
      const data = await res.json();

      if (!data.cartItems) return setCartItems({});

      const map = {};
      data.cartItems.forEach((item) => {
        const pid = item.productId?._id || item.productId;
        map[pid] = item.quantity;
      });

      setCartItems(map);
    } catch (err) {
      console.error("loadCartForUser:", err);
    }
  };

  const persistCartForUser = async (userId = currentUserId, cart = cartItems) => {
    try {
      await fetch(`${API}/api/cart/${userId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ cart }),
      });
    } catch (err) {
      console.error("persistCartForUser:", err);
    }
  };

  /* --------------------------------------------------
     CART OPERATIONS
  --------------------------------------------------*/

  const addToCart = (productId, qty = 1) => {
    setCartItems((prev) => {
      const updated = { ...prev, [productId]: (prev[productId] || 0) + qty };
      persistCartForUser(currentUserId, updated);
      return updated;
    });
  };

  const removeFromCart = (productId, qty = 1) => {
    setCartItems((prev) => {
      const newQty = (prev[productId] || 0) - qty;
      const updated = { ...prev };

      if (newQty <= 0) {
        delete updated[productId];
      } else {
        updated[productId] = newQty;
      }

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
      const p = products.find((pr) => pr._id === pid);
      if (!p) return total;
      return total + p.new_price * qty;
    }, 0);
  };

  const getTotalCartItems = () => {
    return Object.values(cartItems).reduce((a, b) => a + b, 0);
  };

  /* --------------------------------------------------
     ADMIN PRODUCT CRUD
  --------------------------------------------------*/

  const getAuthHeader = () =>
    token ? { Authorization: `Bearer ${token}` } : {};

  const addProduct = async (product) => {
    try {
      const res = await fetch(`${API}/api/products`, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...getAuthHeader() },
        body: JSON.stringify(product),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      fetchProducts();
      return { ok: true };
    } catch (err) {
      return { ok: false, message: err.message };
    }
  };

  const updateProduct = async (id, updates) => {
    try {
      const res = await fetch(`${API}/api/products/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", ...getAuthHeader() },
        body: JSON.stringify(updates),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      fetchProducts();
      return { ok: true };
    } catch (err) {
      return { ok: false, message: err.message };
    }
  };

  const deleteProduct = async (id) => {
    try {
      const res = await fetch(`${API}/api/products/${id}`, {
        method: "DELETE",
        headers: { ...getAuthHeader() },
      });
      if (!res.ok) throw new Error("Delete failed");
      fetchProducts();
      return { ok: true };
    } catch (err) {
      return { ok: false, message: err.message };
    }
  };

  /* --------------------------------------------------
     On Mount
  --------------------------------------------------*/
  useEffect(() => {
    fetchProducts();
    loadCartForUser(currentUserId);
  }, []);

  /* --------------------------------------------------
     PROVIDER VALUE
  --------------------------------------------------*/
  const value = {
    products,
    isLoadingProducts,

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

    addProduct,
    updateProduct,
    deleteProduct,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
};

export default ShopContextProvider;
