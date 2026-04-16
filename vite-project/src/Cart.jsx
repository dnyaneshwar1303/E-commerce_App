import { useEffect } from "react";

export default function Cart({cart, setCart}){


    function removeFromCart(n){
        let filteredProducts=cart.filter((ele)=>{
            return ele.id!==n;
        });

        setCart(filteredProducts);
    }

    useEffect(()=>{
        localStorage.setItem("carts", JSON.stringify(cart));
    },[cart])

    return(
        <>
        <h1 style={{textAlign:"center", textDecorationLine:"underline", marginBottom:"20px"}}>carts</h1>

        <p style={{textAlign:"right", margin:"10px 20px", fontWeight:"bold"}}>
            Total Products: {cart.length}
        </p>

        <p style={{textAlign:"right", margin:"10px 20px", fontWeight:"bold"}}>
            Total Price: {cart.reduce((acc,curr)=>{
                        return acc+=curr.price;
                    },0)}
        </p>

       <div style={{
            display:"grid",
            gridTemplateColumns:"repeat(auto-fill, minmax(220px, 1fr))",
            gap:"20px",
            padding:"20px"
        }}>
        {
            cart.map((ele)=>{
                return(
                    <div 
                        key={ele.id} 
                        style={{
                            border:"1px solid #ddd",
                            borderRadius:"10px",
                            padding:"10px",
                            textAlign:"center",
                            backgroundColor:"#fff",
                            boxShadow:"0 2px 8px rgba(0,0,0,0.1)"
                        }}
                    >
                        <img 
                            style={{
                                width:"100%",
                                height:"150px",
                                objectFit:"cover",
                                borderRadius:"8px"
                            }} 
                            src={ele.thumbnail} 
                            alt="" 
                        />

                        <p style={{margin:"10px 0", fontWeight:"bold"}}>
                            {ele.title} - ₹{ele.price}
                        </p>

                        <p style={{color:"#f39c12"}}>
                            ⭐{ele.rating}
                        </p>

                        <button 
                            style={{
                                marginTop:"10px",
                                padding:"8px 12px",
                                border:"none",
                                borderRadius:"5px",
                                backgroundColor:"#dc3545",
                                color:"#fff",
                                cursor:"pointer"
                            }} 
                            onClick={()=>removeFromCart(ele.id)}
                        >
                            remove product
                        </button>
                    </div>
                    
                )
            })
        }
       </div>
        </>
    )
}