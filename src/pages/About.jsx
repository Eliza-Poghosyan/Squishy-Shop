import { Link } from "react-router";

function About() {
  return (
    <section className="mx-4 py-8 md:mx-25 md:py-12">
      <div className="relative h-[34rem] md:h-175">

        {/* text + button, top left */}
        <div className="absolute top-0 left-0 max-w-sm pr-2 lg:left-10 lg:max-w-2xl lg:pr-0">
          <p className="text-lg font-semibold text-teal-950 md:text-xl">
            Our team is passionate about squishies and imagination, and we
            bring the passion to it. We love experimenting with glitter,
            colors and new shapes every month.
          </p>

          <p className="mt-4 text-lg font-semibold text-teal-950 md:text-xl">
            Every squishy is tested by us for softness and sparkle before it
            reaches you. From ice cubes to cute bears, we want each one to
            make you smile the moment you squeeze it.
          </p>

          <Link
            to="/products"
            className="inline-flex items-center gap-3 mt-6 bg-rose-400/90 hover:bg-rose-400/70 text-cyan-950 font-bold rounded-full pl-6 pr-2 py-2 text-lg hover:scale-105 active:scale-95 transition-transform md:mt-10 md:py-3 md:text-xl">
            Shop squishies
            <span className="bg-amber-50 text-rose-400 rounded-full w-8 h-8 flex items-center justify-center md:w-10 md:h-10">
              →
            </span>
          </Link>
        </div>
        <img
          src="/images/about/bluecake.png"
          alt="Blue squishy"
          className="absolute top-0 right-84 hidden h-48 w-40 object-contain xl:block"
        />
        <img
          src="/images/about/apple.png"
          alt="Apple squishy"
          className="absolute top-66 right-96 hidden h-64 w-64 object-contain xl:block"
        />
        <img
          src="/images/about/bluebear.png"
          alt="Blue bear squishy"
          className="absolute -top-18 -right-22 hidden h-175 w-130 max-w-none object-contain xl:block"
        />
        <h1 className="absolute bottom-0 left-0 z-10 text-5xl font-black leading-none text-rose-400 xl:text-[10rem]">
          ABOUT US
        </h1>
        <img
          src="/images/about/pony.png"
          alt="Pony squishy"
          className="absolute bottom-0 right-70 z-20 hidden h-60 w-60 object-contain xl:block"
        />
        <img
          src="/images/about/stars.png"
          alt="Stars squishy"
          className="absolute -bottom-4 -right-16 z-20 hidden h-52 w-52 object-contain xl:block"
        />
      </div>
    </section>
  );
}

export default About;
