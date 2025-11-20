import React from "react";
import "./Popular.css";
import data_product from "../Assets/data";
import Item from "../item/Item";  // FIXED PATH (lowercase)

const Popular = () => {
  // Only show men products
  const menProducts = data_product.filter(
    (p) => p.category.toLowerCase() === "men"
  );

  return (
    <div className="popular">
      <h1>POPULAR IN MEN</h1>
      <hr />

      <div className="popular-item">
        {menProducts.map((item) => (
          <Item
            key={item.id}
            id={item.id}
            name={item.name}
            image={item.image}
            new_price={item.new_price}
            old_price={item.old_price}
          />
        ))}
      </div>
    </div>
  );
};

export default Popular;
