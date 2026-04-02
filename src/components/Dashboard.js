import React, { useEffect, useState } from "react";
import "../components/Styles/LoginStyle.css"
import Header from "./Header";
import { useNavigate } from "react-router-dom";
import { Data,categories } from "./Dataset";
import Banner from "./Banner";

const Dashboard=()=>{
    const navigate=useNavigate();

    

    const Details=Data
    const Categories=categories

    const[search,setSearch]=useState("")
    const[select,setSelect]=useState("")
    const[count,setCount]=useState(0)
    const[searchBar,setSearchBar]=useState(true)
 
const hanldeNavigate=()=>{
  
      navigate("/shoppingCart")
}
    const filtered=Details.filter((item)=>{
        const matchSearch=
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.category.toLowerCase().includes(search.toLowerCase()) ||
        item.brand.toLowerCase().includes(search.toLowerCase())

        const matchCategory=select===""?true:item.category===select
        return matchSearch && matchCategory;})

useEffect(()=>{
        const check=JSON.parse(localStorage.getItem("login"))
        if(check!==true){
            navigate("/")
        }
    },[])
    return(
    <>
    <Header search={search} setSearch={setSearch} count={count} searchBar={searchBar} setSearchBar={setSearchBar} handleClcik={()=>hanldeNavigate()}/>
    <Banner/>
    <section id="products">
    <div className="dashboard-container">
        <h1 className="dashboard-title">Discover Products</h1>
    <p className="dashboard-subtitle">Find the best products for your needs</p>
        <div className="filter-container">
            <div className="filter-icon">🔎</div>
            <span className="filter-text">Filter by Category</span>
        </div>
        <div className="category-buttons">
            {Categories.map((item)=>(
                <div key={item.id}>
                <button  onClick={()=>setSelect(select==item.name?"":item.name)} className={`cat-btn ${select === item.name ? "active" : ""}`}>{item.name}</button>
                </div>
            ))}
        </div>
        <div className="product-grid" >
            {filtered.map((item)=>(
            <div className="product-card" key={item.id} >
            <div className="badge bestseller">⭐ Bestseller</div>
            <div className="rating">{item.rating}★</div>
            <img src={item.image} onClick={()=>navigate(`/productDetails/${item.id}`)}/>
            <div className="card-info">
                <span className="category">{item.category}</span>
                <h3 >{item.title}</h3>
                <p>{item.brand}</p>
                <p className="desc">{item.description}</p>
                <div className="card-footer">
                    <span className="price">₹ {item.price}</span>
                    <button className="cart-btn" style={{width:"50px",height:"50px"}}>
                    <span className="cart-icon" onClick={(e)=>setCount(count=>(count+1))}>🛒</span>
                    </button>
                </div>
            </div>
            </div>))}
        </div>
    </div>
    </section>
    </>
    )
}
export default Dashboard;
