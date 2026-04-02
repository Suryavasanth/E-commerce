import React from "react";
import "../components/Styles/BannerStyle.css"
import bag from "../assets/images/travel-bag.jpg"
import lap from "../assets/images/asus.jpg"


const Banner=()=>{

return (
  <div className="hero-banner">

    <div className="hero-left">
      <div className="limited-offer">⚡ Limited Time Offer</div>

      <h1 className="hero-title">Super Sale</h1>

      <p className="hero-sub">
        Up to <span className="highlight">70% OFF</span> on Premium Products
      </p>

      <div className="hero-features">
        <div className="feature-item">⚡ Flash deals every hour</div>
        <div className="feature-item">🚚 Free shipping on orders over $50</div> 
      </div>


      <div className="hero-stats">
        <div className="stat"><h3>500+</h3><p>Products</p></div>
        <div className="stat"><h3>50K+</h3><p>Happy Customers</p></div>
        <div className="stat"><h3>⭐ 4.8</h3><p>Rating</p></div>
      </div>
    </div>

    <div className="hero-right">
      <div className="hero-image-box">
        <img src={lap} alt="bags" />

        <div className="tag-1">
          🔥 Trending <span>Best Sellers</span>
        </div>

        <div className="tag-2">
          🟢 24h <span>Fast Delivery</span>
        </div>

        <div className="discount-badge">70% OFF</div>
      </div>
    </div>

  </div>
);
}

export default Banner;