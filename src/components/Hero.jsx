import { useState } from "react";
import { ALL_SIZES, formatPrice } from "../data/products";

export default function Hero({ activeAge, onSelectAge, onAddFeatured }) {
  const [featuredSize, setFeaturedSize] = useState("2-5Y");

  const ageRanges = [
    { id: "0-2Y", label: "0–2 Years" },
    { id: "2-5Y", label: "2–5 Years" },
    { id: "5-8Y", label: "5–8 Years" },
    { id: "8-12Y", label: "8–12 Years" },
  ];

  return (
    <section className="bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800 text-white pt-6 pb-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="rounded-3xl bg-slate-800/75 border border-slate-700/80 p-5 sm:p-8 shadow-xl">
          <div className="grid lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                100% Pure & Soft Cotton Clothes for Kids
              </span>

              <h1 className="font-editorial text-2xl sm:text-4xl font-bold leading-tight text-white">
                Comfy, colorful outfits made for{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-emerald-300 to-violet-400">
                  happy kids.
                </span>
              </h1>

              <p className="text-slate-300 text-sm max-w-lg leading-relaxed">
                Shop soft daily wear, party dresses, ethnic kurtas, and cozy night suits. Gentle on skin with zero scratchy neck tags.
              </p>

              {/* Synced Age Chips */}
              <div className="pt-1">
                <div className="flex items-center justify-between max-w-md mb-2">
                  <p className="text-xs font-bold text-slate-300">Filter by Your Child’s Age:</p>
                  {activeAge !== "All" && (
                    <button
                      onClick={() => onSelectAge("All")}
                      className="text-[11px] font-semibold text-sky-400 hover:underline"
                    >
                      Clear ({activeAge})
                    </button>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {ageRanges.map((age) => {
                    const isActive = activeAge === age.id;
                    return (
                      <button
                        key={age.id}
                        onClick={() => onSelectAge(isActive ? "All" : age.id)}
                        aria-pressed={isActive}
                        className={`px-3.5 py-1.5 rounded-full border text-xs font-semibold transition ${
                          isActive
                            ? "bg-sky-400 text-slate-950 border-sky-400 shadow"
                            : "bg-slate-900/70 hover:bg-slate-700 border-slate-600 text-slate-200"
                        }`}
                      >
                        {age.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Featured Card with Size Selector */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden shadow-lg h-64 bg-slate-800 border border-slate-700">
                <img
                  src="https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=900&q=80"
                  alt="Boy wearing sky blue cotton shirt and shorts set"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />

                <div className="absolute bottom-3 left-3 right-3 bg-slate-900/90 backdrop-blur-md border border-slate-700 p-3 rounded-xl space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-bold uppercase text-sky-400 block">
                        Featured Outfit
                      </span>
                      <p className="text-xs font-bold text-white">
                        Sky Blue Cotton Set • {formatPrice(1299)}
                      </p>
                    </div>
                    <button
                      onClick={() => onAddFeatured(1, featuredSize)}
                      className="text-xs font-bold bg-sky-500 hover:bg-sky-400 text-slate-950 px-3 py-1.5 rounded-lg transition shrink-0"
                    >
                      + Add ({featuredSize})
                    </button>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] text-slate-400">Size:</span>
                    {ALL_SIZES.map((sz) => (
                      <button
                        key={sz}
                        onClick={() => setFeaturedSize(sz)}
                        className={`px-2 py-0.5 rounded text-[10px] font-bold transition ${
                          featuredSize === sz
                            ? "bg-sky-400 text-slate-950"
                            : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}