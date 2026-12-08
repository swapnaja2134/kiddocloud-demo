import { MessageCircle } from "lucide-react";
import { WHATSAPP_NUMBER } from "../data/products";

export default function Banner() {
  const waHeroUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hi KiddoCloud Pune! Please share your latest cotton kidswear catalog."
  )}`;

  return (
    <section className="bg-sandBand/55 border-b border-stone-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 grid md:grid-cols-12 gap-7 items-center">
        {/* Left Copy */}
        <div className="md:col-span-7 min-w-0 space-y-4">
          <span className="inline-block px-3 py-1 bg-white border border-stone-200 rounded-full text-[11px] font-extrabold uppercase tracking-wider text-tealAccent">
            100% Pure Indian Cotton • Ages 0–12
          </span>

          <h1 className="font-display text-3xl sm:text-5xl font-bold text-inkDark leading-[1.12] break-words">
            Soft everyday clothes for{" "}
            <span className="text-coralBrand">playful kids.</span>
          </h1>

          <p className="text-sm sm:text-base text-stone-600 max-w-md font-medium leading-relaxed">
            Breathable cotton sets, festive kurtas, and night suits crafted in Pune—gentle on skin with zero scratchy tags.
          </p>

          <div className="pt-1 flex flex-wrap items-center gap-3">
            <a
              href="#suggested"
              className="inline-block px-6 py-3 rounded-lg bg-coralBrand hover:bg-coralDark text-white font-display font-semibold text-sm sm:text-base shadow-sm transition"
            >
              Shop Collection →
            </a>
            <a
              href={waHeroUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-3 rounded-lg bg-white hover:bg-green-50 text-whatsappGreen border border-stone-300 font-extrabold text-xs sm:text-sm transition"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              Order on WhatsApp
            </a>
          </div>
        </div>

        {/* Right Editorial Photo */}
        <div className="md:col-span-5 min-w-0">
          <div className="relative rounded-2xl overflow-hidden border border-stone-200 shadow-md h-64 sm:h-80 bg-white">
            <img
              src="https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=900&q=85"
              alt="Smiling child wearing bright breathable cotton outfit outdoors"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-lg text-[11px] font-extrabold text-inkDark shadow-sm">
              COD & Fast Delivery Across India
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}