import ProductCard from "../components/ProductCard";
import { Link } from "react-router";
import { useContext } from "react";
import { CartContext} from "../context/CartContext";

function Cart() {
  const { cartCount, cart, totalPrice} = useContext(CartContext);

    if (cartCount === 0) {
    return (
      <section className="mx-25 py-12">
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
      <div className="grid grid-cols-5 gap-2 pb-8 pt-8 my-5 mx-25">
        {cart.map((item, index) => (
          <ProductCard
            key={`${item.id}-${index}`}
            product={item}
          />
        ))}
      </div>
      <div className="mt-10 flex items-end px-10 justify-between border-teal-950 border-t pt-6">
        <span className="pl-25 text-xl text-teal-950 font-semibold">
          Total:
        </span>
        <span className="pr-25 text-2xl text-teal-950 font-bold">
          ${totalPrice}
        </span>
      </div>
    </div>
  )
}

export default Cart;