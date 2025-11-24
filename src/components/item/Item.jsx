import React, { useContext } from "react";
import "./Item.css";
import { Link } from "react-router-dom";
import { ShopContext } from "../../context/ShopContext";

const Item = ({ _id, id, image, name, new_price, old_price }) => {
  const { addToCart } = useContext(ShopContext);

  // ALWAYS convert id to string
  const realId = (_id || id)?.toString();

  return (
    <div className="item">
      <Link to={`/product/${realId}`}>
        <img src={image} alt={name} onClick={() => window.scrollTo(0, 0)} />
      </Link>

      <p>{name}</p>

      <div className="item-prices">
        <div className="item-price-new">${new_price}</div>
        <div className="item-price-old">${old_price}</div>
      </div>

      {/* ⭐ FIX: prevent click bubbling so card is NOT triggered */}
      <button
        onClick={(e) => {
          e.stopPropagation();     // ⛔ prevent card/image click
          e.preventDefault();      // ⛔ prevent Link navigation
          addToCart(realId);
          alert("Added to cart successfully!");
        }}
      >
        ADD TO CART
      </button>
    </div>
  );
};

export default Item;
