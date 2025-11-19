import React, { useContext } from "react";
import "./CSS/ShopCategory.css";
import { ShopContext } from "../context/ShopContext";
import Item from "../components/Item/Item";


const ShopCategory = ({ banner, category }) => {
  const { products, isLoadingProducts } = useContext(ShopContext);

  const filtered = products.filter((p) => p.category === category);

  return (
    <div className="shop-category">
      <img className="shopcategory-banner" src={banner} alt="category banner" />

      <div className="shopcategory-indexSort">
        <p>
          <span>Showing {filtered.length}</span> products in "{category}"
        </p>
      </div>

      {/* Loading State */}
      {isLoadingProducts ? (
        <p className="loading-text">Loading products...</p>
      ) : (
        <div className="shopcategory-products">
          {filtered.length === 0 ? (
            <p>No products found in this category.</p>
          ) : (
            filtered.map((item) => (
              <Item
                key={item._id}
                _id={item._id}   // IMPORTANT: MongoDB ID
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
