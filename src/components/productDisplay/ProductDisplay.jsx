import React, { useContext, useState } from "react";
import "./ProductDisplay.css";
import star_icon from "../Assets/star_icon.png";
import star_dull_icon from "../Assets/star_dull_icon.png";
import { ShopContext } from "../../context/ShopContext";

const ProductDisplay = ({ product }) => {
  const { addToCart } = useContext(ShopContext);
  const [msg, setMsg] = useState("");

  // Safety: If product not loaded yet
  if (!product) {
    return (
      <div className="productdisplay loading">
        <p>Loading product...</p>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product._id);

    setMsg("Added to cart successfully!");

    setTimeout(() => {
      setMsg("");
    }, 10000);
  };

  return (
    <div className="productdisplay">
      <div className="productdisplay-left">
        <div className="productdisplay-img-list">
          <img src={product.image} alt={product.name} />
          <img src={product.image} alt={product.name} />
          <img src={product.image} alt={product.name} />
          <img src={product.image} alt={product.name} />
        </div>
      </div>

      <div className="productdisplay-img">
        <img
          className="productdisplay-main-img"
          src={product.image}
          alt={product.name}
        />
      </div>

      <div className="productdisplay-right">
        <h1>{product.name}</h1>

        <div className="productdisplay-right-star">
          <img src={star_icon} alt="rating" />
          <img src={star_icon} alt="rating" />
          <img src={star_icon} alt="rating" />
          <img src={star_icon} alt="rating" />
          <img src={star_dull_icon} alt="rating" />
          <p>(333)</p>
        </div>

        <div className="productdisplay-right-prices">
          <div className="productdisplay-right-price-old">
            ${product.old_price}
          </div>
          <div className="productdisplay-right-price-new">
            ${product.new_price}
          </div>
        </div>

        <div className="productdisplay-right-description">
          A lightweight, knitted, comfortable pullover shirt with premium
          quality fabric suitable for all-day wear.
        </div>

        <button onClick={handleAddToCart}>
          ADD TO CART
        </button>

        {/* ✅ Success Message */}
        {msg && (
          <p style={{ color: "green", fontWeight: "bold", marginTop: "10px" }}>
            {msg}
          </p>
        )}

        <p className="productdisplay-right-category">
          <span>Category: </span>
          {product.category}
        </p>
      </div>
    </div>
  );
};

export default ProductDisplay;
