import { Link, useLocation } from 'react-router'
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function ProductCard({product}){
    const location = useLocation()
    const { addToCart, removeFromCart } = useContext(CartContext);
    const isCartPage = location.pathname === '/cart'

    const btn = "font-sm bg-green-200 hover:bg-amber-50 text-teal-950 border-2 font-bold rounded-full border-green-200 hover:border-amber-50 px-4 py-2 mt-2 hover:scale-105 active:scale-95 transition-transform";
    
    return(
        <Link to={`/products/${product.id}`} className="block h-full">
            <div className="flex h-full flex-col bg-emerald-300/20 hover:bg-rose-400 text-teal-950 border border-emerald-200/20 hover:border-rose-400 rounded-2xl hover:text-amber-50 p-3 transition-colors duration-300">
                <img className="mx-auto h-46 w-full max-w-56 shrink-0 object-contain" src={product.image} alt={product.name} />
                <div className="flex flex-1 flex-col px-5 pt-2 pb-5">
                    <p className="line-clamp-2 min-h-8 font-bold">{product.name}</p>
                    <p className="line-clamp-3 min-h-8 font-sm">{product.description}</p>
                    <p className="font-bold pb-4">{product.price}$</p>
                {isCartPage ? (
                    <button onClick={(e) => { e.preventDefault(); removeFromCart(product) }} className={`${btn} mt-auto`}> Remove </button>
                    ) : (
                    <button onClick={(e) => { e.preventDefault(); addToCart(product) }} className={`${btn} mt-auto`}> Add </button>
                    )}
                </div>
            </div>
        </Link>
    )
}
export default ProductCard;
