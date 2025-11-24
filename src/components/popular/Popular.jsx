import React, { useContext } from "react";
import "./Popular.css";
import Item from "../item/Item";
import { ShopContext } from "../../context/ShopContext";

const Popular = () => {
  const { popular } = useContext(ShopContext);

  return (
    <div className="popular">
      <h1>POPULAR IN MEN</h1>
      <hr />
      <div className="popular-item">
        {popular.map((item) => (
          <Item
            key={item._id}
            _id={item._id}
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
