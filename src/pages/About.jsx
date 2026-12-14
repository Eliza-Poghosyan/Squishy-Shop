import { Link } from "react-router";

function About() {
  return (
    <section className="mx-25 py-12">
      <div className="relative h-150">

        {/* small text + button, top left */}
        <div className="absolute top-0 left-0 max-w-sm">
          <p className="text-lg font-semibold text-teal-950">
            Our team is passionate about squishies and imagination, and we
            bring the passion to it. We love experimenting with glitter,
            colors and new shapes every month.
          </p>

          <Link
            to="/products"
            className="inline-flex items-center gap-3 mt-6 bg-rose-400 hover:bg-emerald-200 text-amber-50 hover:text-teal-950 rounded-full pl-5 pr-2 py-2 font-bold transition-colors duration-300"
          >
            Shop squishies
            <span className="bg-amber-50 text-rose-400 rounded-full w-8 h-8 flex items-center justify-center">
              →
            </span>
          </Link>
        </div>

        {/* small image, top right */}
        <img
          src="/images/about/bluecake.png"
          alt="Blue squishy"
          className="hidden md:block absolute top-0 right-40 w-32 h-32s"
        />

        {/* big image, right */}
        <img
          src="/images/about/bluebear.png"
          alt="Pink squishy"
          className="hidden md:block absolute top-24 right-0 w-72 h-80 "
        />

        {/* big heading, bottom left */}
        <h1 className="absolute bottom-0 left-0 z-10 text-7xl md:text-[10rem] font-black leading-none text-rose-400">
          ABOUT US
        </h1>

        {/* small image overlapping the end of the heading */}
        <img
          src="/images/about/pony.png"
          alt="Green squishy"
          className="hidden md:block absolute bottom-0 right-72 z-20 w-36 h-36"
        />
      </div>
    </section>
  );
}

export default About;