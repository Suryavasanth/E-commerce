import React, { useState } from "react"
import "../components/Styles/CheckoutStyle.css"
import Header from "./Header"
import { useNavigate } from "react-router-dom"

const Checkout=()=>{
       
  const productdata=JSON.parse(localStorage.getItem("productdata"))
  const navigate=useNavigate();
  const[data,setData]=useState({name:"",email:"",address:"",city:"",pincode:"",cartNumber:"",expireDate:"",cvv:""})
      const[error,setError]=useState("")

  const handleData=(e)=>{
    setData({...data,[e.target.name]:e.target.value})
    setError("")
  }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleSubmit=()=>{
    localStorage.setItem("customer",JSON.stringify(data))
    if(!data.name||!data.email||!data.address||!data.city||!data.pincode||!data.cartNumber||!data.expireDate||!data.cvv){
      setError("please fill all details")
    }
    else if(!emailPattern.test(data.email)){
      setError("Invalid Email")
    }
    else{
    navigate("/billing")
  }
  }

    return(
<>
<Header/>
<div className="checkout-container">
  <div className="checkout-header">
    <span className="back-btn" onClick={()=>navigate("/shoppingCart")}>← Back to Cart</span>
    <h2>🛒 Checkout</h2>
  </div>
  <div className="checkout-content">
    <div className="checkout-left">
    <div className="checkout-card">
        <h3 className="section-title">📍 Shipping Information</h3>
        {error && <p className="error-banner">{error}</p>}
        <label>Full Name</label>
        <input type="text" placeholder="John Doe" name="name" onChange={handleData}/>

        <label>Email</label>
        <input type="email" placeholder="your@email.com" name="email" onChange={handleData}/>

        <label>Address</label>
        <input type="text" placeholder="123 Main Street" name="address" onChange={handleData}/>

        <div className="row">
          <div>
            <label>City</label>
            <input type="text" placeholder="New York" name="city" onChange={handleData}/>
          </div>

          <div>
            <label>Pin Code</label>
            <input type="text" placeholder="10001" name="pincode" maxLength={6} onChange={handleData}/>
          </div>
        </div>
      </div>

      <div className="checkout-card">
        <h3 className="section-title">💳 Payment Information</h3>
        {error && <p className="error-banner">{error}</p>}
        <label>Card Number</label>
        <input type="text" placeholder="1234 5678 9012 3456" name="cartNumber" maxLength={20} onChange={handleData}/>
        <div className="row">
          <div>
            <label>Expiry Date</label>
            <input type="date" placeholder="MM/YY" name="expireDate" onChange={handleData}/>
          </div>
            <div>
            <label>CVV</label>
            <input type="text" placeholder="123" maxLength={3} name="cvv" onChange={handleData}/>
          </div>
        </div>
      </div>
    </div>
    <div className="summary-card">
      <h3>Order Summary</h3>
    <div className="summary-item">
        <span>{productdata.title} </span>
        <span>{productdata.price}</span>
      </div>
        <div className="summary-item">
        <span>Subtotal x{productdata.qty}</span>
        <span>{productdata.rate}</span>
      </div>
        <div className="summary-item">
        <span>Tax (10%)</span>
        <span>{productdata.tax}</span>
      </div>

      <div className="summary-item">
        <span>Shipping</span>
        <span className="free">FREE</span>
      </div>

      <div className="summary-total">
        <span>Total</span>
        <span className="total-price">{productdata.total}</span>
      </div>
    </div>
  </div>

  <button className="place-order-btn" onClick={(e)=>handleSubmit()}>
    Place Order – {productdata.total}
  </button>
</div>
        </>
    )
}

export default Checkout;