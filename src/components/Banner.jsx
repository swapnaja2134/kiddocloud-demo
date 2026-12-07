export default function Banner() {
  return (
    <section className="relative bg-sandBand/75 overflow-hidden">
      {/* Subtle Hand-Drawn Star & Cloud Doodles */}
      <svg
        className="hidden sm:block absolute top-6 left-10 w-10 h-10 text-coralBrand/30"
        viewBox="0 0 40 40"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M20 2L24.5 14.5L37 16L27.5 24.5L30.5 37L20 30L9.5 37L12.5 24.5L3 16L15.5 14.5L20 2Z" />
      </svg>
      <svg
        className="hidden md:block absolute bottom-12 right-12 w-16 h-10 text-tealAccent/20"
        viewBox="0 0 64 40"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M16 36H48C54.6 36 60 30.6 60 24C60 17.8 55.3 12.7 49.2 12.1C47.1 5.2 40.7 0 33 0C24.5 0 17.5 6.2 16.2 14.3C9.4 15.3 4 21.1 4 28C4 32.4 7.6 36 12 36H16Z" />
      </svg>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 grid md:grid-cols-12 gap-8 items-center">
        {/* Left: Single Headline + One Primary CTA */}
        <div className="md:col-span-7 space-y-4">
          <span className="inline-block px-3 py-1 bg-white border-2 border-inkDark rounded-md text-xs font-extrabold text-inkDark shadow-[2px_2px_0px_#1C1917]">
            100% Soft Indian Cotton • Ages 0–12
          </span>

          <h1 className="font-display text-3xl sm:text-5xl font-bold text-inkDark leading-[1.12]">
            Soft everyday clothes for{" "}
            <span className="text-coralBrand underline decoration-mustardPop decoration-4 underline-offset-4">
              playful kids.
            </span>
          </h1>

          <p className="text-sm sm:text-base text-stone-700 max-w-md font-semibold">
            Breathable cotton sets, festive kurtas, and night suits stitched with love in Pune—zero scratchy tags.
          </p>

          <div className="pt-1">
            <a
              href="#suggested"
              className="inline-block px-6 py-3 rounded-xl bg-coralBrand hover:bg-coralDark text-white font-display font-semibold text-base border-2 border-inkDark shadow-[4px_4px_0px_#1C1917] active:translate-y-0.5 transition"
            >
              Shop New Collection →
            </a>
          </div>
        </div>

        {/* Right: Clean Framed Kidswear Photo */}
        <div className="md:col-span-5">
          <div className="relative rounded-2xl overflow-hidden border-2 border-inkDark shadow-[6px_6px_0px_#1C1917] h-64 sm:h-72 bg-white">
            <img
              src="https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=900&q=80"
              alt="Child wearing comfortable sky blue cotton shirt and shorts"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-3 left-3 bg-white/95 border border-inkDark px-3 py-1 rounded-md text-xs font-extrabold text-inkDark">
              COD & Fast Delivery Across India
            </div>
          </div>
        </div>
      </div>

      {/* Wavy Divider into Cream Canvas */}
      <svg
        viewBox="0 0 1440 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-6 sm:h-8 block text-creamBg"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 24C240 48 480 0 720 24C960 48 1200 0 1440 24V48H0V24Z"
          fill="currentColor"
        />
      </svg>
    </section>
  );
}