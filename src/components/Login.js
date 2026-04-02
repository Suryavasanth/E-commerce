import React, {  useEffect, useState } from "react";
import "../components/Styles/LoginStyle.css"
import { useNavigate } from "react-router-dom";

const Login=()=>{
    const Navigate=useNavigate();
    const[data,setData]=useState({email:"",password:""})
    const[error,setError]=useState("")
    const[login,setLogin]=useState(false)

    useEffect(()=>{
        if(login){
         const check=localStorage.getItem("login");
         if(check==="true"){
        Navigate("/dashboard")
         }
         }
    },[login])

    const handleData=(e)=>{
        setData({...data,[e.target.name]:e.target.value})
        setError("")
    }
    const handleSubmit=(e)=>{
        e.preventDefault();

        if(!data.email || !data.password){
            setError("please fill all require fields")
            return;
        }
        const users = JSON.parse(localStorage.getItem("users")) || [];
        
        const Found=users.find((item)=>item.email===data.email && item.password===data.password)
        
        if(Found){
            setLogin(true)
            localStorage.setItem("login","true")

            alert("Login successful")
            Navigate("/dashboard");
        }
        else{
            setError("invalid details")
        }
        
        setData({email:"",password:""})
}

    return(
        <div class="auth-wrapper">
            <div class="login-card">
                <div class="login-icon">
                <img src="D:\surya\surya-e.commerce\public\bag-shopping-shop.svg" height={"50px"} width={"50px"} alt="icon"/>
                </div>
                <form onSubmit={handleSubmit}>
                <h2>Welcome to Login</h2>
                <p class="subtitle"> Log in to continue your shopping journey</p>
                {error && <p className="error-banner">{error}</p>}
                <label htmlFor="email">Email</label>
                <div class="input-box">
                    <i class="fa-solid fa-envelope"></i>
                    <input type="email" placeholder="Enter your email" name="email" onChange={handleData}/>
                </div>
                <label htmlFor="password">Password</label>
                <div class="input-box">
                    <i class="fa-solid fa-lock"></i>
                    <input type="password" placeholder="Enter your Password" name="password" onChange={handleData}/>
                </div>
            <button type="submit" class="login-btn">Login</button>
            <p class="signup-text">Don’t have an account?<span onClick={()=>Navigate("/SignUp")}>Sign up </span></p>
            </form>
        </div>
        </div>
    )
}

export default Login;