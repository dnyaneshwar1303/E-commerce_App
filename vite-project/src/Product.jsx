import { useEffect, useState } from "react"

export default function Product({product, setProduct, setCart, cart}){

    const[loading, setLoading]=useState(true);
    const[err, setError]=useState(null);
    const[text, setText]=useState("");
    const[search, setSearch]=useState("");
    const[sortOrder, setSortOrder]=useState("low");

    useEffect(()=>{
        async function fetchProducts(){
            try{
                let res=await fetch("https://dummyjson.com/products");
                if(!res.ok){
                    throw new Error("failed to fetch products");
                }
                let data= await res.json();
                setProduct(data.products);
                 console.log(data.products);
            }catch(err){
                setError(err.message);
            }finally{
                setLoading(false);
            }
        }
        fetchProducts();
    },[]);


    function addToCart(n){
        let productExist=cart.find((ele)=>{
            return ele.id===n;
        });

        if(productExist)return;
        
        let addProduct=product.find((ele)=>{
            return ele.id===n;
        });

        setCart(prev=>[...prev,addProduct]);
    }

    useEffect(()=>{
        localStorage.setItem("carts",JSON.stringify(cart));
    },[cart]);

    useEffect(()=>{
        let time=setTimeout(()=>{
            setSearch(text);
        },500);

        return()=>{
            clearTimeout(time);
        }
    },[text]);

    let searchedProducts=product.filter((ele)=>{
        return ele.title.toLowerCase().includes(search.toLocaleLowerCase());
    });

    const sortedProducts = [...searchedProducts].sort((a,b)=>{
        return sortOrder === "low" ? a.price - b.price : b.price - a.price;
    })

    if(loading)return<h4 style={{textAlign:"center", marginTop:"20px"}}>Loading...</h4>
    if(err)return <h4 style={{textAlign:"center", color:"red"}}>{err}</h4>

    return(
        <>
        <h1 style={{textAlign:"center", marginBottom:"20px"}}>Product</h1>

        <div style={{display:"flex", justifyContent:"center", gap:"10px", marginBottom:"20px"}}>
        <input 
            style={{padding:"10px", width:"250px", borderRadius:"5px", border:"1px solid #ccc"}} 
            type="text" 
            value={text} 
            placeholder="search product" 
            onChange={(e)=>setText(e.target.value)}
        />
        <select 
            style={{padding:"10px", borderRadius:"5px", border:"1px solid #ccc"}}
            onChange={(e)=>setSortOrder(e.target.value)}
        >
            <option value="low">Price Low High</option>
            <option value="high">Price High to Low</option>
        </select>
        </div>

        <div style={{
            display:"grid",
            gridTemplateColumns:"repeat(auto-fill, minmax(220px, 1fr))",
            gap:"20px",
            padding:"10px"
        }}>
            {
                sortedProducts.map((ele)=>{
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
                                src={ele.thumbnail} 
                                alt="" 
                                style={{width:"100%", height:"150px", objectFit:"cover", borderRadius:"8px"}}
                            />
                            <p style={{fontWeight:"bold", margin:"10px 0"}}>{ele.title.slice(0,10)}</p>
                            <p style={{color:"#555"}}>category: {ele.category}</p>
                            <p style={{color:"#f39c12"}}>⭐{ele.rating}</p>
                            <p style={{fontWeight:"bold"}}>₹{ele.price}</p>
                            <button 
                                style={{
                                    marginTop:"10px",
                                    padding:"8px 12px",
                                    border:"none",
                                    borderRadius:"5px",
                                    backgroundColor:"#007bff",
                                    color:"#fff",
                                    cursor:"pointer"
                                }} 
                                onClick={()=>addToCart(ele.id)}
                            >
                                add to cart
                            </button>
                        </div>
                    )
                })
            }
            { (searchedProducts.length===0)&&
                <h4 style={{gridColumn:"1/-1", textAlign:"center"}}>no products found</h4>
            }
        </div>
        </>
    )
};
