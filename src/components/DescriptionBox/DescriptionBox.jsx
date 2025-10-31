import React from "react";
import "./DescriptionBox.css";

const DescriptionBox = () => {
  return (
    <div className="descriptionbox">
      <div className="descriptionbox-navigator">
        <div className="descriptionbox-nav-box">Description</div>
        <div className="descriptionbox-nav-box fade">Reviews (1330)</div>
      </div>
      <div className="descriptionbox-description">
        <p>
          It acts as a virtual marketplace where businesses and individuals can showcase
          their offerings, interact with customers, and carry out secure
          transactions without the need for a physical store.
        </p>
        <p>
          These websites have become increasingly popular due to their
          convenience, accessibility, and global reach. 
        </p>
      </div>
    </div>
  );
};

export default DescriptionBox;
