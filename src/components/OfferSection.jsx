import { useState } from "react";
import { CheckCircle2, Copy } from "lucide-react";
import { comboItems, ALL_SIZES, formatPrice } from "../data/products";

export default function OfferSection({ onAddSingle, onAddFullLook, onNotify }) {
  const [comboSize, setComboSize] = useState("5-8Y");
  const [copied, setCopied] = useState(false);

  const original = comboItems.reduce((sum, item) => sum + item.price, 0);
  const combo = Math.round(original * 0.85);
  const saved = original - combo;

  const copyCoupon = () => {
    navigator.clipboard?.writeText("CLOUD15");
    setCopied(true);
    onNotify("Copied coupon code CLOUD15!");
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="offer" className="bg-tealAccent text-white py-10 my-4 relative overflow-hidden z-10">
      {/* Subtle White Corner Doodles */}
      <svg
        className="hidden lg:block absolute top-6 left-4 w-12 h-16 text-white/15 -rotate-12 pointer-events-none"
        viewBox="0 0 56 76"
        fill="none"
        aria-hidden="true"
      >
        <path d="M28 4L46 24L28 46L10 24L28 4Z" stroke="currentColor" strokeWidth="2.8" />
        <path d="M28 46C24 54 34 60 26 72" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      <svg
        className="hidden lg:block absolute bottom-6 right-5 w-9 h-9 text-white/15 -rotate-12 pointer-events-none"
        viewBox="0 0 44 44"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M22 4L26.2 15.8L38 17.2L29 25.4L31.6 37.5L22 31.2L12.4 37.5L15 25.4L6 17.2L17.8 15.8L22 4Z"
          stroke="currentColor"
          strokeWidth="2.8"
        />
      </svg>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6 relative z-10">
        {/* Top Coupon Strip */}
        <div className="bg-sandBand text-inkDark rounded-xl p-3.5 sm:px-5 border border-amber-300 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="-rotate-3 inline-block px-2.5 py-1 bg-coralBrand text-white font-display font-bold text-xs rounded shadow-sm">
              SALE 15% OFF
            </span>
            <p className="text-xs sm:text-sm font-extrabold">
              First order from Pune or anywhere in India? Apply code{" "}
              <span className="underline decoration-coralBrand decoration-2">CLOUD15</span> in your bag.
            </p>
          </div>
          <button
            onClick={copyCoupon}
            className="px-3.5 py-1.5 rounded-lg bg-inkDark text-white text-xs font-extrabold flex items-center gap-1.5 hover:bg-stone-800 transition shrink-0"
          >
            {copied ? <CheckCircle2 className="w-3.5 h-3.5 text-mustardPop" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? "Copied CLOUD15" : "Copy Code"}</span>
          </button>
        </div>

        {/* 3-Piece Combo Deal */}
        <div className="grid lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 relative rounded-2xl overflow-hidden h-64 border border-teal-700">
            <img
              src="https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=85"
              alt="3-piece cotton hoodie, joggers, and inner t-shirt combo"
              className="w-full h-full object-cover"
            />
            <span className="absolute top-3 left-3 -rotate-2 bg-mustardPop text-inkDark px-3 py-1 rounded-md text-xs font-extrabold shadow-sm">
              Combo Deal • Save {formatPrice(saved)}
            </span>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  3-Piece Playtime Combo
                </h2>
                <p className="text-xs sm:text-sm text-teal-100">
                  Hoodie + Cotton Joggers + Inner Tee together at 15% off.
                </p>
              </div>

              <div className="flex items-center gap-1 bg-teal-900/70 p-1 rounded-lg border border-teal-700">
                <span className="text-[10px] font-bold text-teal-200 px-1.5">Size:</span>
                {ALL_SIZES.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setComboSize(sz)}
                    className={`px-2 py-1 rounded text-[10px] font-extrabold transition ${
                      comboSize === sz
                        ? "bg-mustardPop text-inkDark"
                        : "text-teal-100 hover:bg-teal-800"
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-2.5">
              {comboItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-teal-900/60 border border-teal-700/80 rounded-xl p-2.5 flex flex-col justify-between gap-2"
                >
                  <div className="flex items-center gap-2.5">
                    <img src={item.img} alt={item.alt} className="w-10 h-10 rounded-lg object-cover shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-white truncate">{item.title}</p>
                      <p className="text-[11px] text-teal-200">{formatPrice(item.price)}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => onAddSingle(item.id, comboSize)}
                    className="w-full py-1 rounded bg-teal-800 hover:bg-teal-700 text-[11px] font-bold text-teal-100 transition"
                  >
                    + Add single ({comboSize})
                  </button>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-teal-700">
              <div>
                <span className="text-[11px] text-teal-200 block">
                  Total for all 3 pieces ({formatPrice(original)} separately):
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-2xl font-bold text-mustardPop">
                    {formatPrice(combo)}
                  </span>
                  <span className="text-xs line-through text-teal-300">{formatPrice(original)}</span>
                  <span className="text-[11px] font-extrabold bg-coralBrand text-white px-2 py-0.5 rounded">
                    Save {formatPrice(saved)}
                  </span>
                </div>
              </div>
              <button
                onClick={() => onAddFullLook(comboSize)}
                className="px-5 py-2.5 rounded-xl bg-mustardPop hover:bg-amber-400 text-inkDark font-display font-bold text-sm shadow-[0_4px_0_#B45309] active:translate-y-0.5 transition"
              >
                Add 3-Piece Combo ({comboSize})
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}