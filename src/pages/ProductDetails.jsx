import { useParams, Link } from "react-router"
import { products } from '../data/products'
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function ProductDetails() {
  const { productId } = useParams()
  const { addToCart } = useContext(CartContext);
   const product = products.data.find(item => item.id === +productId)
  if (!product) {
    return (
      <section className="mx-4 py-12 md:mx-25">
        <h1 className="text-3xl font-bold text-teal-950">
          Product not found
        </h1>
        <Link to="/" className="bg-emerald-200/20 hover:bg-rose-400 text-teal-950  border-emerald-200/20 hover:border-rose-400 rounded-2xl hover:text-amber-50 p-3 transition-colors duration-300">
          Back to home
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-4 py-12 min-h-screen md:mx-25">
      <Link
        to="/products"
        className="bg-emerald-200/20 hover:bg-rose-400 text-teal-950  border-emerald-200/20 hover:border-rose-400 rounded-2xl hover:text-amber-50 p-3 transition-colors duration-300"
        >
        ← Back to Products
      </Link>

      <div className="grid gap-8 rounded-2xl bg-emerald-200/20 p-6 text-teal-950 md:grid-cols-2">
        <img
          src={product.image}
          alt={product.name}
          className="h-80 w-full rounded-xl object-contain md:object-cover"
        />

        <div>
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <p className="mt-3">{product.description}</p>
          <p className="mt-6 text-2xl font-bold">{product.price}$</p>

          <button
            onClick={() => addToCart(product)}
            className="mt-6 bg-rose-400/90 hover:bg-rose-400/70 text-cyan-950 font-bold rounded-full px-8 py-3 hover:scale-105 active:scale-95 transition-transform"
            >
            Add to Cart
          </button>
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;
