import { Link } from "react-router-dom"
export default function Header(){
    return(
        <div style={{
            display:"flex",
            justifyContent:"space-between",
            alignItems:"center",
            padding:"10px 20px",
            backgroundColor:"#ffffff",
            boxShadow:"0 2px 5px rgba(0,0,0,0.1)"
        }}>
        <Link 
            style={{
                textDecorationLine:"none",
                borderRadius:"5px",
                color:"#fff",
                backgroundColor:"#007bff",
                padding:"8px 12px",
                fontWeight:"bold"
            }} 
            to="/"
        >
            Products
        </Link>

        <Link 
            style={{
                textDecorationLine:"none",
                borderRadius:"5px",
                color:"#fff",
                backgroundColor:"#28a745",
                padding:"8px 12px",
                fontWeight:"bold"
            }} 
            to="/cart"
        >
            Cart
        </Link>
        </div>
      
    )
}