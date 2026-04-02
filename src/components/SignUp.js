import React, {useState } from "react";
import "../components/Styles/LoginStyle.css"
import { Users } from "./Dataset";
import { useNavigate } from "react-router-dom";

const SignUp=()=>{
  
    const User=Users
    localStorage.setItem("users",JSON.stringify(User));

    const[data,setData]=useState({name:"",email:"",password:""})
    const[error,setError]=useState("")

    const Navigate=useNavigate();

    const handleData=(e)=>{
        setData({...data,[e.target.name]:e.target.value})
        setError("")
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const handleSubmit=(e)=>{
        if(!data.name || !data.email || !data.password){
            setError("please fill all details")
            return;
        }
        if(!emailPattern.test(data.email)){
            setError("Invalid Email")
        }
        e.preventDefault();
        let users = JSON.parse(localStorage.getItem("users")) || [];
        const newUser={id:Date.now(),...data};
        users.push(newUser);
        localStorage.setItem("users",JSON.stringify(users));
        alert("Signup successful");
        Navigate("/");
    }
    return(
        <div className="auth-wrapper">
            <div className="login-card">
                <div className="login-icon">
                <img src="bag-shopping-shop.svg" height="50" width="50" alt="icon" />
                </div>
                <form onSubmit={handleSubmit}>
                    <h2>Create Your Account</h2>
                    <p className="subtitle">Join us and start shopping smart</p>
                    {error && <p className="error-banner">{error}</p>}
                    <label htmlFor="name">Name</label>
                    <div className="input-box">
                        <i className="fa-solid fa-user"></i>
                        <input type="text" placeholder="Enter name" name="name" onChange={handleData}/>
                    </div>
                    <label htmlFor="email">Email</label>
                    <div className="input-box">
                        <i className="fa-solid fa-envelope"></i>
                        <input type="email" placeholder="Enter Email" name="email" onChange={handleData}/>
                    </div>
                    <label htmlFor="password">Password</label>
                    <div className="input-box">
                        <i className="fa-solid fa-lock"></i>
                        <input type="password" placeholder="Enter password" name="password" onChange={handleData}/>
                    </div>
                    <button type="submit" className="login-btn">SignUp</button>
                    <p class="signup-text">Already have an account? <span onClick={()=>Navigate("/")}>Login</span></p>
                </form>
            </div>
        </div>
    )
}
export default SignUp;