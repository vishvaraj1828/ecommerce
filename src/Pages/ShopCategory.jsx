import React, { useContext } from "react";
import "./CSS/ShopCategory.css";
import { ShopContext } from "../context/ShopContext";
import Item from "../components/item/Item";

const ShopCategory = ({ banner, category }) => {
  const { products, isLoadingProducts } = useContext(ShopContext);

  // ⭐ FIX — normalize category (pant → pants, shirts → shirt)
  const normalize = (str) =>
    str?.trim().toLowerCase().replace(/s$/, ""); // remove ending "s"

  const filtered = products.filter(
    (p) => normalize(p.category) === normalize(category)
  );

  return (
    <div className="shop-category">
      <img className="shopcategory-banner" src={banner} alt="category banner" />

      <div className="shopcategory-indexSort">
        <p>
          <span>Showing {filtered.length}</span> products in "{category}"
        </p>
      </div>

      {isLoadingProducts ? (
        <p className="loading-text">Loading products...</p>
      ) : (
        <div className="shopcategory-products">
          {filtered.length === 0 ? (
            <p>No products found in this category.</p>
          ) : (
            filtered.map((item) => (
              <Item
                key={item._id || item.id}
                _id={item._id || item.id}
                name={item.name}
                image={item.image}
                new_price={item.new_price}
                old_price={item.old_price}
              />
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default ShopCategory;
