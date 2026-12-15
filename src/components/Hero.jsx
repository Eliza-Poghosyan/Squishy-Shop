import { Link } from 'react-router-dom'
function Hero() {

  return (
    <section className="bg-teal-800/20 text-cyan-950 py-12 md:py-18 my-8 md:my-12 rounded-3xl mx-4 md:mx-25">
      <div className="px-4 md:px-24 py-2">
        <h1 className="text-3xl font-extrabold sm:text-4xl lg:text-6xl">
          Squish Your First
        </h1>
        <h2 className="text-4xl font-extrabold sm:text-6xl lg:text-8xl">
          Squishy!
        </h2>
        <p className="mt-4 text-lg md:text-xl">
          A Little Squish, A Lot of Joy!
        </p>
        <Link 
          to="/products"
          className="inline-block mt-8 bg-rose-400/90 hover:bg-rose-400/70 text-cyan-950 font-bold rounded-full px-8 py-3 hover:scale-105 active:scale-95 transition-transform">
          Shop squishies
        </Link>
      </div>
      
    </section>
  );
}
export default Hero;
