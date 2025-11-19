import React, { useState, useEffect, useContext } from "react";
import { ShopContext } from "../../context/ShopContext";

const API = process.env.REACT_APP_API_URL;

const ProductsManagement = () => {
  const { token } = useContext(ShopContext);

  const [products, setProducts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    category: "men",
    new_price: "",
    old_price: "",
    image: ""
  });

  // -----------------------------------------
  // 1. FETCH PRODUCTS FROM BACKEND
  // -----------------------------------------
  const fetchProducts = async () => {
    try {
      const res = await fetch(`${API}/api/products`);
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error("Error loading products", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // -----------------------------------------
  // 2. HANDLE SUBMIT — ADD / UPDATE
  // -----------------------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingProduct) {
        // UPDATE PRODUCT
        await fetch(`${API}/api/products/${editingProduct._id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(formData)
        });
      } else {
        // ADD PRODUCT
        await fetch(`${API}/api/products`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(formData)
        });
      }

      // refresh list
      fetchProducts();
      setShowForm(false);
      setEditingProduct(null);
      setFormData({
        name: "",
        category: "men",
        new_price: "",
        old_price: "",
        image: ""
      });

    } catch (err) {
      console.error("Error saving product", err);
    }
  };

  // -----------------------------------------
  // 3. EDIT PRODUCT
  // -----------------------------------------
  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      category: product.category,
      new_price: product.new_price,
      old_price: product.old_price,
      image: product.image
    });
    setShowForm(true);
  };

  // -----------------------------------------
  // 4. DELETE PRODUCT
  // -----------------------------------------
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this?")) return;

    try {
      await fetch(`${API}/api/products/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      fetchProducts();
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  // -----------------------------------------

  return (
    <div className="products-management">

      <div className="section-header">
        <h1>Products Management</h1>
        <button
          className="btn-primary"
          onClick={() => {
            setEditingProduct(null);
            setFormData({
              name: "",
              category: "men",
              new_price: "",
              old_price: "",
              image: ""
            });
            setShowForm(true);
          }}
        >
          Add New Product
        </button>
      </div>

      {/* Product Form */}
      {showForm && (
        <div className="dashboard-section">
          <h2>{editingProduct ? "Edit Product" : "Add New Product"}</h2>
          <form onSubmit={handleSubmit}>
            
            <div className="form-group">
              <label>Product Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
              />
            </div>

            <div className="form-group">
              <label>Category</label>
              <select
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }
              >
                <option value="men">Men</option>
                <option value="women">Women</option>
                <option value="kid">Kids</option>
              </select>
            </div>

            <div className="form-group">
              <label>New Price</label>
              <input
                type="number"
                value={formData.new_price}
                onChange={(e) =>
                  setFormData({ ...formData, new_price: e.target.value })
                }
                required
              />
            </div>

            <div className="form-group">
              <label>Old Price</label>
              <input
                type="number"
                value={formData.old_price}
                onChange={(e) =>
                  setFormData({ ...formData, old_price: e.target.value })
                }
                required
              />
            </div>

            <div className="form-group">
              <label>Image URL</label>
              <input
                type="text"
                value={formData.image}
                onChange={(e) =>
                  setFormData({ ...formData, image: e.target.value })
                }
                required
              />
            </div>

            <button type="submit" className="btn-success">
              {editingProduct ? "Update Product" : "Add Product"}
            </button>

            <button
              type="button"
              className="btn-delete"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>
          </form>
        </div>
      )}

      {/* Products Table */}
      <div className="dashboard-section">
        <h2>
          All Products ({products.length})
        </h2>

        <table className="dashboard-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Image</th>
              <th>Name</th>
              <th>Category</th>
              <th>New Price</th>
              <th>Old Price</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.map((p) => (
              <tr key={p._id}>
                <td>{p._id.slice(-6)}</td>
                <td>
                  <img
                    src={p.image}
                    alt={p.name}
                    style={{ width: "50px", height: "50px" }}
                  />
                </td>
                <td>{p.name}</td>
                <td>{p.category}</td>
                <td>${p.new_price}</td>
                <td>${p.old_price}</td>

                <td>
                  <button className="btn-edit" onClick={() => handleEdit(p)}>
                    Edit
                  </button>

                  <button
                    className="btn-delete"
                    onClick={() => handleDelete(p._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
};

export default ProductsManagement;
