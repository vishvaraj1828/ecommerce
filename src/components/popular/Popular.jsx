import React, { useEffect, useState } from "react";
import "./Popular.css";
import Item from "../Item/Item";

const API = process.env.REACT_APP_API_URL || "http://localhost:5000";

const Popular = () => {
  const [products, setProducts] = useState([]);

  const fetchPopularProducts = async () => {
    try {
      const res = await fetch(`${API}/api/products/popular`);
      if (!res.ok) throw new Error("Failed to fetch popular products");

      const data = await res.json();
      setProducts(data);
    } catch (error) {
      console.error("Error fetching popular products:", error);
    }
  };

  useEffect(() => {
    fetchPopularProducts();
  }, []);

  return (
    <div className="popular">
      <h1>POPULAR IN MEN</h1>
      <hr />

      <div className="popular-item">
        {products.length === 0 ? (
          <p>Loading popular items...</p>
        ) : (
          products.map((item) => (
            <Item
              key={item._id}
              _id={item._id}
              name={item.name}
              image={item.image}
              new_price={item.new_price}
              old_price={item.old_price}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default Popular;
