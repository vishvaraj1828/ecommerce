import React, { useEffect, useState } from "react";

const API = process.env.REACT_APP_API_URL || "http://localhost:5000";

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  // Edit modal state
  const [editing, setEditing] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [loadingAction, setLoadingAction] = useState(false);
  const token = localStorage.getItem("token") || null;

  const loadProducts = async () => {
    try {
      const res = await fetch(`${API}/api/products`);
      const data = await res.json();
      setProducts(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  // Normalize helper for search (pant -> pants, shirts -> shirt)
  const normalize = (str) => str?.trim().toLowerCase().replace(/s$/, "") || "";

  // Filter products by search
  const filteredProducts = products.filter((p) => {
    const name = (p.name || "").toLowerCase();
    const cat = normalize(p.category);
    const term = normalize(search.toLowerCase());
    if (!term) return true;
    return name.includes(search.toLowerCase()) || cat.includes(term);
  });

  // Open edit modal
  const openEdit = (product) => {
    setEditProduct({
      id: product._id,
      name: product.name || "",
      category: product.category || "",
      new_price: product.new_price ?? 0,
      old_price: product.old_price ?? product.new_price ?? 0,
      image: product.image || "",
      stock: product.stock ?? 0,
      description: product.description || "",
    });
    setEditing(true);
  };

  const closeEdit = () => {
    setEditing(false);
    setEditProduct(null);
  };

  const handleEditChange = (field, value) => {
    setEditProduct((prev) => ({ ...prev, [field]: value }));
  };

  // Submit update
  const submitUpdate = async () => {
    if (!editProduct) return;
    setLoadingAction(true);

    try {
      const payload = {
        name: editProduct.name,
        category: editProduct.category,
        new_price: Number(editProduct.new_price),
        old_price: Number(editProduct.old_price),
        image: editProduct.image,
        stock: Number(editProduct.stock),
        description: editProduct.description,
      };

      const res = await fetch(`${API}/api/products/${editProduct.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data?.message || "Failed to update product");
      } else {
        await loadProducts();
        closeEdit();
      }
    } catch (err) {
      console.error("Update error:", err);
      alert("Update failed. Check console.");
    } finally {
      setLoadingAction(false);
    }
  };

  // Delete product
  const handleDelete = async (id, name) => {
    const confirmed = window.confirm(`Delete product "${name}"?`);
    if (!confirmed) return;

    setLoadingAction(true);

    try {
      const res = await fetch(`${API}/api/products/${id}`, {
        method: "DELETE",
        headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      });

      const data = await res.json();

      if (!res.ok) alert(data?.message || "Delete failed");
      else await loadProducts();
    } catch (err) {
      console.error("Delete error:", err);
      alert("Delete failed. Check console.");
    } finally {
      setLoadingAction(false);
    }
  };

  return (
    <div className="admin-dashboard">
      <h1>Products</h1>

      <input
        type="text"
        placeholder="Search by name or category..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "60%",
          padding: "10px",
          marginBottom: "20px",
          fontSize: "16px",
          borderRadius: "8px",
          border: "1px solid #ddd",
        }}
      />

      <table className="recent-orders">
        <thead>
          <tr>
            <th style={{ width: 90 }}>Image</th>
            <th>Name</th>
            <th>Old Price</th>
            <th>New Price</th>
            <th>Category</th>
            <th>Stock</th>
            <th style={{ width: 180 }}>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredProducts.length === 0 ? (
            <tr>
              <td colSpan="7">No matching products found.</td>
            </tr>
          ) : (
            filteredProducts.map((p) => (
              <tr key={p._id}>
                <td>
                  <img
                    src={p.image}
                    alt={p.name}
                    width="60"
                    style={{ borderRadius: "8px", objectFit: "cover" }}
                  />
                </td>
                <td>{p.name}</td>
                <td>₹ {p.old_price}</td>
                <td>₹ {p.new_price}</td>
                <td>{p.category}</td>
                <td>{p.stock}</td>
                <td>
                  <button
                    onClick={() => openEdit(p)}
                    style={{
                      marginRight: 8,
                      padding: "8px 12px",
                      borderRadius: 8,
                      border: "none",
                      background: "#0b84ff",
                      color: "white",
                      cursor: "pointer",
                    }}
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(p._id, p.name)}
                    style={{
                      padding: "8px 12px",
                      borderRadius: 8,
                      border: "none",
                      background: "#ff4b4b",
                      color: "white",
                      cursor: "pointer",
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* EDIT MODAL */}
      {editing && editProduct && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999,
          }}
          onClick={closeEdit}
        >
          <div
            style={{
              width: 720,
              maxWidth: "92%",
              background: "white",
              borderRadius: 12,
              padding: 20,
              boxShadow: "0 8px 30px rgba(0,0,0,0.15)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 style={{ marginTop: 0 }}>Edit Product</h2>

            <div style={{ display: "grid", gap: 10 }}>
              <label>
                Name
                <input
                  value={editProduct.name}
                  onChange={(e) => handleEditChange("name", e.target.value)}
                  style={{ width: "100%", padding: 8, marginTop: 6 }}
                />
              </label>

              {/* CATEGORY DROPDOWN FIX */}
              <label style={{ flex: 1 }}>
                Category
                <select
                  value={editProduct.category}
                  onChange={(e) => handleEditChange("category", e.target.value)}
                  style={{
                    width: "100%",
                    padding: 8,
                    marginTop: 6,
                    background: "white",
                  }}
                >
                  <option value="">Select Category</option>
                  <option value="shirt">Shirt</option>
                  <option value="pants">Pants</option>
                  <option value="kid">Kid</option>
                </select>
              </label>

              <label>
                Stock
                <input
                  type="number"
                  value={editProduct.stock}
                  onChange={(e) => handleEditChange("stock", e.target.value)}
                  style={{ width: "100%", padding: 8, marginTop: 6 }}
                />
              </label>

              <div style={{ display: "flex", gap: 10 }}>
                <label style={{ flex: 1 }}>
                  Old Price
                  <input
                    type="number"
                    value={editProduct.old_price}
                    onChange={(e) =>
                      handleEditChange("old_price", e.target.value)
                    }
                    style={{ width: "100%", padding: 8, marginTop: 6 }}
                  />
                </label>

                <label style={{ flex: 1 }}>
                  New Price
                  <input
                    type="number"
                    value={editProduct.new_price}
                    onChange={(e) =>
                      handleEditChange("new_price", e.target.value)
                    }
                    style={{ width: "100%", padding: 8, marginTop: 6 }}
                  />
                </label>
              </div>

              <label>
                Image URL
                <input
                  value={editProduct.image}
                  onChange={(e) => handleEditChange("image", e.target.value)}
                  style={{ width: "100%", padding: 8, marginTop: 6 }}
                />
              </label>

              <label>
                Description
                <textarea
                  value={editProduct.description}
                  onChange={(e) =>
                    handleEditChange("description", e.target.value)
                  }
                  style={{
                    width: "100%",
                    padding: 8,
                    marginTop: 6,
                    minHeight: 80,
                  }}
                />
              </label>

              <div
                style={{
                  display: "flex",
                  gap: 10,
                  justifyContent: "flex-end",
                }}
              >
                <button
                  onClick={closeEdit}
                  style={{
                    padding: "10px 14px",
                    borderRadius: 8,
                    border: "none",
                    background: "#ddd",
                    cursor: "pointer",
                  }}
                  disabled={loadingAction}
                >
                  Cancel
                </button>

                <button
                  onClick={submitUpdate}
                  style={{
                    padding: "10px 14px",
                    borderRadius: 8,
                    border: "none",
                    background: "#0b84ff",
                    color: "white",
                    cursor: "pointer",
                  }}
                  disabled={loadingAction}
                >
                  {loadingAction ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProducts;
