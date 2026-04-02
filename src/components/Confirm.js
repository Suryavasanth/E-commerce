import React, { useEffect } from "react";
import "../components/Styles/ConfirmStyle.css"
import { useNavigate } from "react-router-dom";

const Confirm=()=>{
    const total=JSON.parse(localStorage.getItem("productdata",))
    const navigate=useNavigate()
    useEffect(()=>{
        setTimeout(() => {
            navigate("/dashboard")
        }, 2000);
},[])
return (
  <div className="success-container">

    <div className="success-card">
      
      <div className="success-icon">
        ✓
      </div>

      <h2 className="success-title">Order Placed Successfully!</h2>

      <p className="success-subtext">
        Thank you for your purchase. You will receive a confirmation email shortly.
      </p>

      <div className="success-total-box">
        <p className="success-total-label">💫 Order Total</p>
        <p className="success-total-amount">₹{total.total}</p>
      </div>

      <p className="redirect-text">• Redirecting to home page...</p>
    </div>

  </div>
);
};

export default Confirm;