import ProductCard from "../components/ProductCard";
import { Link } from "react-router";
import { useContext } from "react";
import { CartContext} from "../context/CartContext";

function Cart() {
  const { cartCount, cart, totalPrice} = useContext(CartContext);

    if (cartCount === 0) {
    return (
      <section className="mx-4 py-12 md:mx-25">
        <h1 className="text-3xl font-bold">
          Your Cart is Empty
        </h1>
        <p className="text-xl font-semibold">
          You haven't added anything yet!
        </p>
        <Link
          to="/products"
          className="bg-emerald-200/20 hover:bg-rose-400 text-teal-950  border-emerald-200/20 hover:border-rose-400 rounded-2xl hover:text-amber-50 p-3 transition-colors duration-300"
        > Continue Shopping
        </Link>
      </section>
    );
  }
  return (
    <div className="flex flex-col justify-between min-h-screen text-white py-10">
      <div className="my-5 grid grid-cols-1 gap-4 px-4 pb-8 pt-8 sm:grid-cols-2 md:mx-25 md:grid-cols-3 md:gap-3 md:px-0 lg:grid-cols-5 lg:gap-2">
        {cart.map((item, index) => (
          <ProductCard
            key={`${item.id}-${index}`}
            product={item}
          />
        ))}
      </div>
      <div className="sticky bottom-0 z-40 mt-4 flex items-end justify-between backdrop-blur-md border-teal-950 border-t px-4 pt-6 md:px-10">
        <span className="text-xl text-teal-950 font-semibold md:pl-25">
          Total:
        </span>
        <span className="text-2xl text-teal-950 font-bold md:pr-25">
          ${totalPrice}
        </span>
      </div>
    </div>
  )
}

export default Cart;
