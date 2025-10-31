import React from "react";
import "./Hero.css";

import hero_image from "../Assets/img1.png";

const Hero = () => {
  return (
    <div className="hero">
      <div className="hero-left">
        <h2>NEW COLLECTIONS ONLY</h2>
        <div>
          <div className="hero-hand-icon">
            <p>New Collections</p>
            {/* <img src={hand_icon} alt="" /> */}
          </div>
          {/* <p>Best Selling</p> */}
          <p>for everyone</p>
        </div>
        <div className="hero-latest-btn">
          <div> Collections</div>
          {/* <img src={arrow_icon} alt="" /> */}
        </div>
      </div>
      <div className="hero-right">
        <img src={hero_image} alt="" />
      </div>
    </div>
  );
};

export default Hero;
