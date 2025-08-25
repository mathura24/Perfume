import React from "react";
import ReactDom from "react-dom/client"
import "./style.css"
import Navbar from  "./components/Navbar.js"
import Search from "./components/Search.js"
import Product from "./components/Product.js"
import About from "./components/About.js"
import Footer from  "./components/Footer.js"


import { Component } from "react"



const root = ReactDom.createRoot(document.getElementById("root"))







        

 







root.render(
    <>
        <Navbar></Navbar>
        <Search></Search>
        <Product></Product>
        <About></About>
        <Footer></Footer>
    </>
)

