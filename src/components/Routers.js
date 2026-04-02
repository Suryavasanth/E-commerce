import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./Login";
import SignUp from "./SignUp";
import Dashboard from "./Dashboard";
import ProductDetails from "./ProductDetails";
import ShoppingCart from "./ShoppingCart";
import Billing from "./Billing";
import Checkout from "./Checkout";
import Confirm from "./Confirm";

const Routers=()=>{
    return(
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<Login/>}/>
            <Route path="/signup" element={<SignUp/>}/>
            <Route path="/dashboard" element={<Dashboard/>}/>
            <Route path="/productDetails/:id" element={<ProductDetails/>}/>
            <Route path="/shoppingCart" element={<ShoppingCart/>}/>
            <Route path="/checkout" element={<Checkout/>}/>
            <Route path="/billing" element={<Billing/>}/>
            <Route path="/confirm" element={<Confirm/>}/>
        </Routes>
    </BrowserRouter>
    )
}

export default Routers;