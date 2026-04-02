import React from "react"
import "../components/Styles/LoginStyle.css"
import { useNavigate } from "react-router-dom"
import logo from "../assets/images/E-Commerce.png"
import surya from "../assets/images/surya.png"


const Header=({search,setSearch,count,handleClcik,searchBar,setSearchBar})=>{
    const navigate=useNavigate();

       const handleAddToCart=()=>{
        navigate("/shoppingCart")
    }

     const handleLogout=()=>{
        navigate("/")
        localStorage.removeItem("login")
    }

    return(
            <header class="header">
            <div class="logo-section">
                <div class="logo-icon">
                <img src={logo} alt="logo" />
                </div>
                <h2 class="logo-text">Surya's Shop</h2>
            </div>
            {searchBar &&(
            <div class="search-bar">
                <p class="search-icon">🔍</p>
                <input type="text" placeholder="Search products..." onChange={(e)=>setSearch(e.target.value)}/>
            </div>)}

            <div class="header-right">
                <div class="profile-box">
                <p class="profile-icon"><img src={surya} className="profile-img" /></p>
                <span>surya</span>
                </div>
                <div className="cart-wrapper">
                <p class="cart-icon">🛒{ count > 0 && <span className="cart-count" onClick={handleAddToCart}>{count}</span>}</p>
                </div>
                <div class="logout">
                <p class="logout-icon"><span onClick={()=>handleLogout()}>➡️ Logout</span></p>
                </div>
            </div>
            </header>
    )
}
export default Header;
