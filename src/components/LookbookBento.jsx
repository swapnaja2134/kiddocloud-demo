import { ArrowDown } from "lucide-react";

export default function LookbookBento({ onSelectCategory }) {
  const categories = [
    {
      id: "Daily Wear",
      tag: "Everyday Comfort",
      title: "Daily Wear & Play Sets",
      desc: "Soft cotton shirts, shorts & joggers",
      img: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=80",
      alt: "Kids wearing daily cotton shirts and shorts",
    },
    {
      id: "Party & Ethnic",
      tag: "Weddings & Birthdays",
      title: "Party & Ethnic Wear",
      desc: "Flared frocks & soft festive kurtas",
      img: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=800&q=80",
      alt: "Kids dressed in festive Indian ethnic wear",
    },
    {
      id: "Night Suits",
      tag: "Bedtime Wear",
      title: "Soft Cotton Night Suits",
      desc: "Cool pyjama & shorts sleep sets",
      img: "https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=800&q=80",
      alt: "Toddler in soft cotton night suit pyjamas",
    },
    {
      id: "School & Play",
      tag: "Value Combos",
      title: "School & Daycare Packs",
      desc: "Multi-pack tees for daily washing",
      img: "https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?auto=format&fit=crop&w=800&q=80",
      alt: "Kids wearing everyday school and play t-shirts",
    },
  ];

  return (
    <section id="categories" className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-5 gap-2">
        <div>
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-slateDeep">
            Shop by Category
          </h2>
          <p className="text-xs sm:text-sm text-slate-700 mt-0.5">
            Tap a category below to filter matching outfits in New Arrivals.
          </p>
        </div>
        <button
          onClick={() => onSelectCategory("All")}
          className="text-xs font-bold text-cobaltPop hover:underline self-start sm:self-auto"
        >
          Show All Outfits
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {categories.map((cat) => (
          <div
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className="group cursor-pointer relative rounded-2xl overflow-hidden h-44 bg-sky-100 shadow-sm hover:shadow-md transition"
          >
            <img
              src={cat.img}
              alt={cat.alt}
              className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent" />
            <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white space-y-1">
              <span className="px-2 py-0.5 rounded-full bg-white/90 text-slateDeep text-[10px] font-bold uppercase">
                {cat.tag}
              </span>
              <h3 className="font-editorial text-lg font-bold leading-snug">{cat.title}</h3>
              <div className="flex items-center justify-between pt-0.5">
                <p className="text-[11px] text-slate-200 line-clamp-1">{cat.desc}</p>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-300 group-hover:text-white shrink-0 ml-2">
                  Shop now <ArrowDown className="w-3 h-3" aria-hidden="true" />
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}