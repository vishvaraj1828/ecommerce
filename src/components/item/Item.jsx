import React from "react";
import "./Item.css";
import { Link } from "react-router-dom";

const Item = ({ _id, image, name, new_price, old_price }) => {
  if (!_id) return null; // Prevents crashes if product missing

  return (
    <div className="item">
      <Link to={`/product/${_id}`}>
        <img
          src={image || "/placeholder.jpg"}   // Safe fallback
          alt={name || "Product"}
          onClick={() => window.scrollTo(0, 0)}
        />
      </Link>

      <p>{name || "Unnamed Product"}</p>

      <div className="item-prices">
        <div className="item-price-new">
          ${new_price ? new_price.toFixed(2) : "0.00"}
        </div>
        <div className="item-price-old">
          ${old_price ? old_price.toFixed(2) : "0.00"}
        </div>
      </div>
    </div>
  );
};

export default Item;
