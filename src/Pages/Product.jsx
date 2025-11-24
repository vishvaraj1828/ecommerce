import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import ProductDisplay from "../components/productDisplay/ProductDisplay";

// STATIC DATA IMPORTS (IMPORTANT!)
import newCollections from "../components/Assets/new_collections";
import allProducts from "../components/Assets/all_product";

const Product = () => {
  const { productId } = useParams();
  const { products } = useContext(ShopContext);

  let product = null;

  // 1️⃣ Try MongoDB
  product = products.find((p) => p._id === productId);

  // 2️⃣ Try New Collections
  if (!product) {
    product = newCollections.find((p) => p.id.toString() === productId);
  }

  // 3️⃣ Try All Products
  if (!product) {
    product = allProducts.find((p) => p.id.toString() === productId);
  }

  if (!product) {
    return (
      <div style={{ padding: "40px" }}>
        <h2>Product Not Found</h2>
        <p>ID: {productId}</p>
      </div>
    );
  }

  return <ProductDisplay product={product} />;
};

export default Product;
