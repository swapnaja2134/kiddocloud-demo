import { MessageCircle } from "lucide-react";
import { WHATSAPP_NUMBER } from "../data/products";

export default function Banner() {
  const waHeroUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hi KiddoCloud Pune! Please share your latest cotton kidswear catalog."
  )}`;

  return (
    <section className="relative bg-sandBand/80 overflow-hidden z-10">
      {/* Crisp Off-White / White Doodles in Safe Corners & Center Gap */}
      <svg
        className="hidden sm:block absolute top-4 left-5 w-16 h-10 text-white/90 pointer-events-none"
        viewBox="0 0 80 48"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M20 40H60C67.7 40 74 33.7 74 26C74 18.8 68.5 12.9 61.5 12.1C59 5.1 52.3 0 44.3 0C35.2 0 27.6 6.7 26.2 15.5C18.3 16.5 12 23.3 12 31.5C12 36.2 15.6 40 20 40Z" />
      </svg>

      <svg
        className="hidden md:block absolute top-9 left-[49%] w-24 h-16 text-white/95 pointer-events-none"
        viewBox="0 0 96 64"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M4 54C18 58 32 48 26 38C21 30 12 38 18 46C25 54 44 46 54 34"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="4 5"
        />
        <path
          d="M56 26L90 10L74 42L66 31L56 26Z"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>

      <svg
        className="hidden sm:block absolute top-4 right-6 w-9 h-9 text-white/90 pointer-events-none"
        viewBox="0 0 44 44"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M22 4L26.2 15.8L38 17.2L29 25.4L31.6 37.5L22 31.2L12.4 37.5L15 25.4L6 17.2L17.8 15.8L22 4Z" />
      </svg>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 grid md:grid-cols-12 gap-7 items-center relative z-10">
        {/* Left: min-w-0 prevents mobile flex/grid overflow */}
        <div className="md:col-span-7 min-w-0 space-y-4">
          <span className="inline-block px-3 py-1 bg-white border border-amber-300 rounded-full text-xs font-extrabold text-tealAccent">
            100% Soft Indian Cotton • Ages 0–12
          </span>

          <h1 className="font-display text-3xl sm:text-5xl font-bold text-inkDark leading-[1.12] break-words">
            Soft everyday clothes for{" "}
            <span className="text-coralBrand underline decoration-mustardPop decoration-4 underline-offset-4">
              playful kids.
            </span>
          </h1>

          <p className="text-sm sm:text-base text-stone-700 max-w-md font-semibold">
            Breathable cotton sets, festive kurtas, and night suits stitched with love in Pune—zero scratchy tags.
          </p>

          <div className="pt-1 flex flex-wrap items-center gap-3">
            <a
              href="#suggested"
              className="inline-block px-5 sm:px-6 py-3 rounded-xl bg-coralBrand hover:bg-coralDark text-white font-display font-semibold text-sm sm:text-base shadow-[0_4px_0_#B8402E] active:translate-y-0.5 transition"
            >
              Shop New Collection →
            </a>
            <a
              href={waHeroUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-3 rounded-xl bg-white hover:bg-green-50 text-whatsappGreen border border-green-300 font-extrabold text-xs sm:text-sm transition"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              Order on WhatsApp
            </a>
          </div>
        </div>

        {/* Right: min-w-0 prevents image frame from pushing viewport width */}
        <div className="md:col-span-5 min-w-0">
          <div className="relative rounded-2xl overflow-hidden border-2 border-inkDark shadow-[5px_5px_0px_#1C1917] h-60 sm:h-72 bg-amber-100">
            <img
              src="https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=900&q=85"
              alt="Smiling child wearing bright breathable cotton outfit outdoors"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute bottom-3 left-3 bg-white/95 border border-stone-300 px-3 py-1 rounded-lg text-xs font-extrabold text-inkDark shadow-sm">
              COD & Fast Delivery Across India
            </div>
          </div>
        </div>
      </div>

      {/* Wavy Divider */}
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