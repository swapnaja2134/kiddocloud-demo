import { MessageCircle } from "lucide-react";
import { WHATSAPP_NUMBER } from "../data/products";
import { CloudDoodle, PaperPlaneDoodle, StarDoodle, SparkleDoodle } from "./Doodles";

export default function Banner() {
  const waHeroUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hi KiddoCloud Pune! Please share your latest cotton kidswear catalog."
  )}`;

  return (
    <section className="relative bg-sandBand/70 overflow-hidden">
      {/* 1. Top-left corner cloud (Teal) */}
      <CloudDoodle className="hidden sm:block absolute top-4 left-4 w-16 h-10 text-tealAccent/25 -rotate-6" />

      {/* 2. Bottom-left corner sparkle (Mustard) */}
      <SparkleDoodle className="hidden sm:block absolute bottom-10 left-6 w-7 h-7 text-mustardPop/50" />

      {/* 3. Open center gap between headline & photo (Coral paper plane) */}
      <PaperPlaneDoodle className="hidden md:block absolute top-10 left-[48%] w-24 h-16 text-coralBrand/40 -rotate-6" />

      {/* 4. Top-right corner star (Coral) */}
      <StarDoodle className="hidden sm:block absolute top-4 right-5 w-9 h-9 text-coralBrand/30 rotate-12" />

      {/* 5. Bottom-right corner cloud (Teal) */}
      <CloudDoodle className="hidden md:block absolute bottom-9 right-4 w-14 h-9 text-tealAccent/25 rotate-3" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 grid md:grid-cols-12 gap-7 items-center relative z-10">
        {/* Left: Clean Badge, Single Headline, Primary + WhatsApp CTA */}
        <div className="md:col-span-7 space-y-4">
          <span className="inline-block px-3 py-1 bg-white/90 border border-amber-300 rounded-full text-xs font-extrabold text-tealAccent">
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

          <div className="pt-1 flex flex-wrap items-center gap-3">
            <a
              href="#suggested"
              className="inline-block px-6 py-3 rounded-xl bg-coralBrand hover:bg-coralDark text-white font-display font-semibold text-sm sm:text-base shadow-[0_4px_0_#B8402E] active:translate-y-0.5 transition"
            >
              Shop New Collection →
            </a>
            <a
              href={waHeroUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl bg-white hover:bg-green-50 text-whatsappGreen border border-green-300 font-extrabold text-xs sm:text-sm transition"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              Order on WhatsApp
            </a>
          </div>
        </div>

        {/* Right: Bright Sunlit Kids Photo */}
        <div className="md:col-span-5">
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