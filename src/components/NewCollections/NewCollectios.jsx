import React, { useContext } from "react";
import "./NewCollections.css";
import Item from "../item/Item";
import { ShopContext } from "../../context/ShopContext";

const NewCollections = () => {
  const { newCollections } = useContext(ShopContext);

  return (
    <div className="new-collections">
      <h1>NEW COLLECTIONS</h1>
      <hr />
      <div className="collections">
        {newCollections.map((item) => (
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

export default NewCollections;
