import React, { useState } from "react";

const API = process.env.REACT_APP_API_URL || "http://localhost:5000";

const AddProduct = () => {
  const [product, setProduct] = useState({
    name: "",
    category: "",
    new_price: "",
    old_price: "",
    image: "",
    stock: 100,
    description: "",
  });

  const [loading, setLoading] = useState(false);
  const token = localStorage.getItem("token");

  // Handle input
  const handleChange = (field, value) => {
    setProduct((prev) => ({ ...prev, [field]: value }));
  };

  // Submit
  const submitProduct = async () => {
    if (!product.name || !product.category || !product.new_price || !product.image) {
      alert("Please fill all required fields.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API}/api/products`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(product),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Product added successfully!");
        setProduct({
          name: "",
          category: "",
          new_price: "",
          old_price: "",
          image: "",
          stock: 100,
          description: "",
        });
      } else {
        alert(data.message || "Error adding product");
      }
    } catch (err) {
      console.error("Add product error:", err);
      alert("Server error");
    }
    setLoading(false);
  };

  return (
    <div className="admin-dashboard">
      <h1>Add Product</h1>

      <div style={{ display: "flex", flexDirection: "column", width: "60%", gap: "15px" }}>
        
        {/* Product Name */}
        <input
          type="text"
          placeholder="Product Name"
          value={product.name}
          onChange={(e) => handleChange("name", e.target.value)}
          style={{ padding: 10 }}
        />

        {/* Category Dropdown */}
        <select
          value={product.category}
          onChange={(e) => handleChange("category", e.target.value)}
          style={{ padding: 10 }}
        >
          <option value="">Select Category</option>

          {/* ONLY THESE THREE */}
          <option value="pants">Pants</option>
          <option value="shirt">Shirt</option>
          <option value="kid">Kid</option>

        </select>

        {/* New Price */}
        <input
          type="number"
          placeholder="New Price"
          value={product.new_price}
          onChange={(e) => handleChange("new_price", e.target.value)}
          style={{ padding: 10 }}
        />

        {/* Old Price */}
        <input
          type="number"
          placeholder="Old Price"
          value={product.old_price}
          onChange={(e) => handleChange("old_price", e.target.value)}
          style={{ padding: 10 }}
        />

        {/* Image URL */}
        <input
          type="text"
          placeholder="Image URL or Base64"
          value={product.image}
          onChange={(e) => handleChange("image", e.target.value)}
          style={{ padding: 10 }}
        />

        {/* Stock */}
        <input
          type="number"
          placeholder="Stock"
          value={product.stock}
          onChange={(e) => handleChange("stock", e.target.value)}
          style={{ padding: 10 }}
        />

        {/* Description */}
        <textarea
          placeholder="Description"
          value={product.description}
          onChange={(e) => handleChange("description", e.target.value)}
          style={{ padding: 10, minHeight: 80 }}
        />

        <button
          onClick={submitProduct}
          disabled={loading}
          style={{
            padding: "12px",
            background: "#0b84ff",
            color: "white",
            border: "none",
            borderRadius: 8,
            cursor: "pointer",
          }}
        >
          {loading ? "Adding..." : "Add Product"}
        </button>
      </div>
    </div>
  );
};

export default AddProduct;
