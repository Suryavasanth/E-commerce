import React, { useState } from "react";
import "../components/Styles/DetailsStyle.css"
import Header from "./Header";
import { useNavigate,useParams } from "react-router-dom";
import {Data} from "./Dataset";

const ProductDetails=()=>{
    const navigate=useNavigate();
    const[count,setCount]=useState(0)
    const[value,setValue]=useState(1)
    const[addToCart,setAddToCart]=useState(false)
    const[searchBar,setSearchBar]=useState(false)
    const handleData=(e)=>{
        const num=e.target.value;
        setCount(Number(num))
    }
    const handleAdd=()=>{
      setCount(value+count)
      setAddToCart(true)
    }
    const handleBuy=()=>{
      if(!addToCart){
        alert("Please add to cart before buying!")
        return
      }
        navigate("/ShoppingCart")
    }
    
    const{id}=useParams();
    const data=Data.find((val)=>val.id===Number(id))
    const oldprice=data.price-100

    localStorage.setItem("product",JSON.stringify({...data,count:count}))

    if(!data){
        return<h2>No data found</h2>
    }
  return (
    <>
    <Header/>
    <div className="product-page">
      <div className="product-container">

        <div className="product-image-box">
          <img src={data.image} alt="product" className="product-image" />
        </div>

        <div className="product-details">

          <span className="tag">{data.category}</span>

          <h1 className="title">{data.title}</h1>
          <span class="product-brand">{data.brand}</span>
          <div className="stars">
            ★★★★☆ <span className="review-text">{data.rating} (256 reviews)</span>
          </div>

          <div className="price-row">
            <span className="price">₹ {data.price}</span>
            <span className="old-price">₹ {oldprice}</span>
            <span className="save-badge">Save 20%</span>
          </div>

          <p className="description">{data.description}</p>

          <div className="qty-box">
            <button className="qty-btn" onClick={()=>value>0?setValue(value-1):value}>−</button>
            <input type="number" className="qty-count" value={value} onChange={handleData}/>
            <button className="qty-btn" onClick={()=>setValue(value+1)}>+</button>
          </div>

          <button className="cart-btn" onClick={(e)=>handleAdd()}>🛒 Add to Cart</button>
          <button className={`cart-btn ${!addToCart ? "disabled-btn" : ""}`} onClick={(e)=>handleBuy()}> BUY NOW !</button>

          <div className="features-row">
            <div className="feature">
              <div className="icon">🚚</div>
              <h4>Free Shipping</h4>
              <p>On orders over $50</p>
            </div>

            <div className="feature">
              <div className="icon">🔄</div>
              <h4>Easy Returns</h4>
              <p>30-day policy</p>
            </div>

            <div className="feature">
              <div className="icon">🛡️</div>
              <h4>Warranty</h4>
              <p>1 year coverage</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default ProductDetails;

