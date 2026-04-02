import React from "react";
import "../components/Styles/BillingSummary.css";
import Header from "./Header";
import { useNavigate } from "react-router-dom";

const Billing = ({ user, product }) => {

    const cust=JSON.parse(localStorage.getItem("customer"))
    const details=JSON.parse(localStorage.getItem("productdata"))
    const navigate=useNavigate()

return(
  <>
  <Header/>
<div className="billing-container">
    <span className="back-btn" onClick={()=>navigate("/checkout")}>← Back to Checkout</span>
  <div className="billing-info-box">
    <h2 className="billing-head">Billing Information</h2>

    <div className="billing-row">
      <span className="billing-label">Name :</span>
      <span className="billing-value">{cust.name}</span>
    </div>

    <div className="billing-row">
      <span className="billing-label">Email :</span>
      <span className="billing-value">{cust.email}</span>
    </div>

    <div className="billing-row">
      <span className="billing-label">Address :</span>
      <span className="billing-value">{cust.address}</span>
    </div>

    <div className="billing-row">
      <span className="billing-label">City :</span>
      <span className="billing-value">{cust.city}</span>
    </div>

    <div className="billing-row">
      <span className="billing-label">Pincode :</span>
      <span className="billing-value">{cust.pincode}</span>
    </div>

    <div className="billing-row">
      <span className="billing-label">Card Number :</span>
      <span className="billing-value">{cust.cartNumber}</span>
    </div>

    <div className="billing-row">
      <span className="billing-label">Expiry Date :</span>
      <span className="billing-value">{cust.expireDate}</span>
    </div>

    <div className="billing-row">
      <span className="billing-label">CVV :</span>
      <span className="billing-value">{cust.cvv}</span>
    </div>
  </div>

  {/* RIGHT SIDE — PRODUCT SUMMARY */}
  <div className="bill-summary-box">
    <h2 className="billing-head">Order Summary</h2>


      <div className="bill-product">
        <img src={details.image} />
        <div>
          <h4>{details.title}</h4>
          <p>Qty: {details.qty}</p>
          <p>₹{details.rate}</p>
        </div>
      </div>

    <div className="bill-total">
      <span>Total</span>
      <span>₹{details.total}</span>
    </div>

    <button className="bill-confirm-btn" onClick={()=>navigate("/confirm")}>Confirm Order</button>
  </div>

</div>
</>
)
}

export default Billing;
