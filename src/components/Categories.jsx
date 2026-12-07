import { ArrowDown } from "lucide-react";

export default function Categories({ activeCategory, onSelectCategory }) {
  const categories = [
    {
      id: "Daily Wear",
      title: "Daily Wear",
      sub: "Shirts, shorts & joggers",
      img: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=600&q=80",
      alt: "Daily wear cotton shirts and shorts",
    },
    {
      id: "Party & Ethnic",
      title: "Party & Ethnic",
      sub: "Frocks & festive kurtas",
      img: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=600&q=80",
      alt: "Party and festive Indian ethnic wear",
    },
    {
      id: "Night Suits",
      title: "Night Suits",
      sub: "Cool cotton pyjama sets",
      img: "https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=600&q=80",
      alt: "Cotton night suits and pyjamas",
    },
    {
      id: "School & Play",
      title: "School & Play",
      sub: "Everyday tee value packs",
      img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80",
      alt: "School and play cotton t-shirts",
    },
  ];

  return (
    <section id="categories" className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-inkDark">
          Shop by Category
        </h2>
        {activeCategory !== "All" && (
          <button
            onClick={() => onSelectCategory("All")}
            className="text-xs font-extrabold text-coralBrand hover:underline"
          >
            Show all categories
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {categories.map((cat) => {
          const isSelected = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(isSelected ? "All" : cat.id)}
              className={`text-left group flex items-center gap-3 p-2.5 rounded-xl border transition ${
                isSelected
                  ? "bg-sandBand border-coralBrand ring-2 ring-coralBrand/20"
                  : "bg-white hover:bg-stone-50 border-stone-200 hover:border-coralBrand"
              }`}
            >
              <img
                src={cat.img}
                alt={cat.alt}
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-lg object-cover shrink-0 border border-stone-200"
              />
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-sm sm:text-base font-bold text-inkDark truncate">
                  {cat.title}
                </h3>
                <p className="text-[11px] text-stone-600 line-clamp-1">{cat.sub}</p>
                <span className="inline-flex items-center gap-0.5 text-[11px] font-extrabold text-coralBrand mt-1">
                  Shop now <ArrowDown className="w-3 h-3" aria-hidden="true" />
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}