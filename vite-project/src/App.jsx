import Product from "./Product"
import {BrowserRouter, Routes, Route} from "react-router-dom";
import Cart from "./Cart";
import Header from "./Header";
import { useState } from "react";

export default function App(){

  const[product, setProduct]=useState([]);
  const[cart, setCart]=useState(()=>{
    let getProducts=localStorage.getItem("carts");
    return getProducts? JSON.parse(getProducts) : []
  });

  return(
    <>
    <div style={{fontFamily:"Arial, sans-serif", backgroundColor:"#f5f5f5", minHeight:"100vh"}}>
    <BrowserRouter>
    
    <div style={{position:"sticky", top:0, zIndex:1000, backgroundColor:"#ffffff", boxShadow:"0 2px 5px rgba(0,0,0,0.1)"}}>
      <Header/>
    </div>

    <div style={{padding:"20px"}}>
    <Routes>
      <Route path="/" element={
        <div style={{backgroundColor:"#ffffff", padding:"20px", borderRadius:"10px", boxShadow:"0 2px 8px rgba(0,0,0,0.1)"}}>
          <Product product={product} setProduct={setProduct} setCart={setCart} cart={cart}/>
        </div>
      }></Route>

      <Route path="/cart" element={
        <div style={{backgroundColor:"#ffffff", padding:"20px", borderRadius:"10px", boxShadow:"0 2px 8px rgba(0,0,0,0.1)"}}>
          <Cart cart={cart} setCart={setCart}/>
        </div>
      }></Route>
    </Routes>
    </div>

    </BrowserRouter>
    </div>
    </>
  )
}