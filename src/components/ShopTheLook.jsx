import { useState } from "react";
import { comboItems, ALL_SIZES, formatPrice } from "../data/products";

export default function ShopTheLook({ onAddSingle, onAddFullLook }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [comboSize, setComboSize] = useState("5-8Y");

  // Compute exact math dynamically from items
  const original = comboItems.reduce((sum, item) => sum + item.price, 0);
  const combo = Math.round(original * 0.85);
  const saved = original - combo;

  return (
    <section id="combo-offer" className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <div className="rounded-3xl bg-gradient-to-br from-sky-100/90 via-white/90 to-violet-100/90 border border-white p-5 sm:p-8 shadow-md">
        <div className="grid lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 relative rounded-2xl overflow-hidden h-64 sm:h-72 shadow">
            <img
              src="https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=800&q=85"
              alt="Child wearing the 3-piece cotton hoodie, joggers, and inner tee combo"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
            <span className="absolute bottom-3 left-3 bg-white/95 px-3 py-1.5 rounded-xl text-xs font-bold text-slateDeep">
              3-Piece Matching Set • Save {formatPrice(saved)} (15%)
            </span>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <span className="px-2.5 py-0.5 rounded-full bg-violet-100 text-violet-800 text-[11px] font-bold uppercase">
                  Combo Offer • Save 15%
                </span>
                <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-slateDeep mt-1.5">
                  Complete 3-Piece Outfit Combo
                </h2>
                <p className="text-xs sm:text-sm text-slate-700 mt-0.5">
                  Buy the Hoodie, Cotton Joggers, and Inner T-Shirt together and save {formatPrice(saved)}.
                </p>
              </div>

              {/* Size Picker for Combo */}
              <div className="flex items-center gap-1 bg-white/80 p-1 rounded-xl border border-sky-200">
                <span className="text-[10px] font-bold text-slate-600 px-1.5">Size:</span>
                {ALL_SIZES.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setComboSize(sz)}
                    className={`px-2 py-1 rounded-lg text-[10px] font-bold transition ${
                      comboSize === sz
                        ? "bg-cobaltPop text-white"
                        : "text-slate-700 hover:bg-sky-50"
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              {comboItems.map((item, idx) => (
                <div
                  key={item.pin}
                  onClick={() => setActiveIndex(idx)}
                  className={`cursor-pointer p-2.5 rounded-xl border transition flex items-center justify-between gap-3 ${
                    activeIndex === idx
                      ? "bg-white border-cobaltPop shadow-sm"
                      : "bg-white/75 border-white hover:bg-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <img src={item.img} alt={item.alt} className="w-10 h-10 rounded-lg object-cover" />
                    <div>
                      <p className="text-xs sm:text-sm font-bold text-slateDeep">{item.title}</p>
                      <p className="text-[11px] text-slate-600">{item.detail}</p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-xs font-bold text-slateDeep block">
                      {formatPrice(item.price)}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddSingle(item.id, comboSize);
                      }}
                      className="text-[11px] font-bold text-cobaltPop hover:underline"
                    >
                      + Add ({comboSize})
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80">
              <div>
                <span className="text-[11px] text-slate-600 block">Combo Price for All 3 Items:</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-xl font-bold text-cobaltPop">{formatPrice(combo)}</span>
                  <span className="text-xs line-through text-slate-500">{formatPrice(original)}</span>
                  <span className="text-[11px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">
                    Save {formatPrice(saved)}
                  </span>
                </div>
              </div>
              <button
                onClick={() => onAddFullLook(comboSize)}
                className="px-5 py-2.5 rounded-full bg-gradient-to-r from-cobaltPop to-violetPop hover:opacity-95 text-white font-semibold text-xs sm:text-sm shadow transition"
              >
                Add Full Combo ({comboSize}) — {formatPrice(combo)}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}