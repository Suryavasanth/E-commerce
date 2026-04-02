import React from "react";
import Header from "./Header";
import "../components/Styles/CartStyle.css";
import { useNavigate } from "react-router-dom";

const ShoppingCart = () => {

  const navigate=useNavigate();

  let product = JSON.parse(localStorage.getItem("product"))

  const price=product.price*product.count
  const tax=Math.round(price*0.04)
  const total=price+tax
  
  const handleCheckout=()=>{
    navigate("/checkout")
  localStorage.setItem("productdata",JSON.stringify({...product,qty:product.count,rate:price,tax:tax,total:total}))
  }
  return (
    <>
    <Header/>
    <div className="cart-container">
    <span className="back-btn" onClick={()=>navigate("/dashboard")}>← Back to Dashboard</span>
      <h2 className="cart-title">
        <span className="icon">📦</span> Shopping Cart
      </h2>

      <div className="cart-layout">

        <div className="cart-item-card">
          <img
            src={product.image}
            alt="product"
            className="cart-item-img"
          />

          <div className="cart-details">
            <span className="category-badge">{product.category}</span>
            <h3 className="item-title">{product.title}</h3>
            <span className="brand-badge">{product.brand}</span>
            <p className="item-desc">{product.description}</p>

            <div className="qty-box">
              <span className="qty-num">Qty : {product.count}</span>
            </div>
          </div>

          <div className="price-section">
            <p className="item-price">₹ {product.price}</p>
            <span className="delete-icon">🗑</span>
          </div>
        </div>

        <div className="order-card">
          <h3>Order Summary</h3>

          <div className="summary-row">
            <span>Price x {product.count}</span>
            <span>{price}</span>
          </div>

          <div className="summary-row">
            <span>Tax (4%)</span>
            <span>{tax}</span>
          </div>

          <div className="summary-row">
            <span>Shipping</span>
            <span className="green">FREE</span>
          </div>

          <div className="summary-total">
            <span>Total</span>
            <span>{total}</span>
          </div>

          <button className="checkout-btn" onClick={(e)=>handleCheckout()}>Proceed to Checkout</button>
          <button className="shop-btn" onClick={()=>navigate("/dashboard")}>Continue Shopping</button>
        </div>

      </div>
    </div>  
    </>
  );
};

export default ShoppingCart;
