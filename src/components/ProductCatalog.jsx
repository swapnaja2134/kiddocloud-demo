import { useState } from "react";
import { Heart, X, Star } from "lucide-react";
import { ALL_SIZES, formatPrice } from "../data/products";

export default function ProductCatalog({
  products,
  activeCategory,
  setActiveCategory,
  ageFilter,
  setAgeFilter,
  maxPrice,
  setMaxPrice,
  sortBy,
  setSortBy,
  wishlist,
  wishlistOnly,
  onToggleWishlist,
  onAddToCart,
  onResetFilters,
}) {
  const [quickViewItem, setQuickViewItem] = useState(null);
  const [modalSize, setModalSize] = useState("2-5Y");
  const [sizePickerProductId, setSizePickerProductId] = useState(null);

  const categories = ["All", "Daily Wear", "Party & Ethnic", "Night Suits", "School & Play"];

  const openDetails = (product) => {
    setQuickViewItem(product);
    setModalSize(ageFilter !== "All" ? ageFilter : product.age);
  };

  const handleQuickAddClick = (product) => {
    if (ageFilter !== "All") {
      onAddToCart(product.id, ageFilter);
    } else {
      setSizePickerProductId(sizePickerProductId === product.id ? null : product.id);
    }
  };

  return (
    <section id="new-arrivals" className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Header & Controls */}
      <div className="space-y-4 mb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-slateDeep">
              {wishlistOnly ? "Your Saved Wishlist" : "New Arrivals"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 mt-0.5">
              Select a size before adding to your bag, or click any outfit for full details.
            </p>
          </div>

          {/* Sort & Price Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              aria-label="Filter by maximum price"
              className="px-3 py-1.5 rounded-full bg-white border border-sky-200 text-xs font-semibold text-slateDeep focus:outline-none focus:border-cobaltPop"
            >
              <option value={5000}>Price: All</option>
              <option value={1000}>Under {formatPrice(1000)}</option>
              <option value={1500}>Under {formatPrice(1500)}</option>
              <option value={2000}>Under {formatPrice(2000)}</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort outfits"
              className="px-3 py-1.5 rounded-full bg-white border border-sky-200 text-xs font-semibold text-slateDeep focus:outline-none focus:border-cobaltPop"
            >
              <option value="featured">Sort: Featured</option>
              <option value="newest">Sort: Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* Category Pills + Synced Age Dropdown */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-xs transition ${
                  activeCategory === cat && !wishlistOnly
                    ? "font-bold bg-cobaltPop text-white shadow-sm"
                    : "font-semibold bg-white/90 text-slate-700 hover:bg-sky-50 border border-slate-200"
                }`}
              >
                {cat === "All" ? "All Clothes" : cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <select
              value={ageFilter}
              onChange={(e) => setAgeFilter(e.target.value)}
              aria-label="Filter by child age"
              className="px-3 py-1.5 rounded-full bg-white border border-sky-200 text-xs font-bold text-slateDeep focus:outline-none focus:border-cobaltPop"
            >
              <option value="All">Age: All (0–12Y)</option>
              <option value="0-2Y">Age: 0–2 Yrs</option>
              <option value="2-5Y">Age: 2–5 Yrs</option>
              <option value="5-8Y">Age: 5–8 Yrs</option>
              <option value="8-12Y">Age: 8–12 Yrs</option>
            </select>

            {(activeCategory !== "All" || ageFilter !== "All" || maxPrice < 5000 || wishlistOnly) && (
              <button
                onClick={onResetFilters}
                className="text-xs font-bold text-cobaltPop hover:underline px-1"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Product Grid or Empty State */}
      {products.length === 0 ? (
        <div className="glass-card rounded-2xl p-10 text-center space-y-2">
          <p className="font-editorial text-xl font-bold text-slateDeep">No outfits for this filter</p>
          <p className="text-xs text-slate-700">
            Try clearing your age, price, or category filter to see all available clothes.
          </p>
          <button
            onClick={onResetFilters}
            className="mt-2 px-5 py-2 rounded-full bg-cobaltPop hover:bg-blue-700 text-white text-xs font-bold transition"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {products.map((p) => {
            const isSaved = wishlist.has(p.id);
            const showSizePicker = sizePickerProductId === p.id;
            return (
              <div
                key={p.id}
                className="glass-card rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition flex flex-col group relative"
              >
                <div
                  onClick={() => openDetails(p)}
                  className="cursor-pointer relative h-48 overflow-hidden bg-sky-50"
                >
                  <img
                    src={p.img}
                    alt={p.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-white/95 text-slateDeep text-[10px] font-bold shadow-sm">
                    {p.badge}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleWishlist(p.id);
                    }}
                    aria-label={isSaved ? `Remove ${p.title} from wishlist` : `Save ${p.title} to wishlist`}
                    className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white/95 flex items-center justify-center shadow-sm"
                  >
                    <Heart
                      className={`w-3.5 h-3.5 ${
                        isSaved ? "fill-violetPop text-violetPop" : "text-slate-600"
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                <div className="p-3.5 flex-1 flex flex-col justify-between space-y-2.5">
                  <div>
                    <div className="flex items-center justify-between text-[10px] font-bold text-slate-600">
                      <span className="text-cobaltPop uppercase">{p.category}</span>
                      <span className="flex items-center gap-0.5 text-slate-700">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" aria-hidden="true" />
                        {p.rating} ({p.reviews})
                      </span>
                    </div>
                    <h3
                      onClick={() => openDetails(p)}
                      className="cursor-pointer font-semibold text-sm text-slateDeep mt-1 line-clamp-1 hover:text-cobaltPop transition"
                    >
                      {p.title}
                    </h3>
                    <span className="inline-block mt-1 px-1.5 py-0.5 rounded bg-sky-100 text-sky-900 text-[10px] font-semibold">
                      Best for {p.age}
                    </span>
                  </div>

                  {/* Inline Size Picker Drawer when "+ Add" is clicked without an active age filter */}
                  {showSizePicker ? (
                    <div className="pt-2 border-t border-slate-200/70 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-slate-700">Pick Age Size:</span>
                        <button
                          onClick={() => setSizePickerProductId(null)}
                          className="text-[10px] text-slate-500 hover:text-slateDeep"
                        >
                          Cancel
                        </button>
                      </div>
                      <div className="grid grid-cols-4 gap-1">
                        {ALL_SIZES.map((sz) => (
                          <button
                            key={sz}
                            onClick={() => {
                              onAddToCart(p.id, sz);
                              setSizePickerProductId(null);
                            }}
                            className="py-1 rounded-lg bg-sky-50 hover:bg-cobaltPop hover:text-white border border-sky-200 text-[10px] font-bold text-slateDeep transition"
                          >
                            {sz}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between pt-2 border-t border-slate-200/60">
                      <span className="text-sm font-bold text-slateDeep">{formatPrice(p.price)}</span>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => openDetails(p)}
                          className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-semibold transition"
                        >
                          Details
                        </button>
                        <button
                          onClick={() => handleQuickAddClick(p)}
                          className="px-3 py-1 rounded-full bg-cobaltPop hover:bg-violetPop text-white text-[11px] font-bold transition"
                        >
                          + Add
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Product Details Modal with Mandatory Size Selection */}
      {quickViewItem && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl grid sm:grid-cols-2 relative">
            <button
              onClick={() => setQuickViewItem(null)}
              aria-label="Close product details"
              className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/90 hover:bg-slate-100 text-slateDeep flex items-center justify-center shadow"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
            <div className="bg-sky-50 h-56 sm:h-auto">
              <img src={quickViewItem.img} alt={quickViewItem.alt} className="w-full h-full object-cover" />
            </div>
            <div className="p-5 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full bg-violet-100 text-violet-800 text-[10px] font-bold uppercase">
                    {quickViewItem.category}
                  </span>
                  <span className="flex items-center gap-1 text-xs font-bold text-slate-700">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
                    {quickViewItem.rating} ({quickViewItem.reviews} reviews)
                  </span>
                </div>
                <h3 className="font-editorial text-xl font-bold text-slateDeep mt-2">
                  {quickViewItem.title}
                </h3>
                <p className="text-lg font-bold text-cobaltPop mt-0.5">
                  {formatPrice(quickViewItem.price)}
                </p>
                <p className="text-xs text-slate-700 leading-relaxed mt-2">{quickViewItem.desc}</p>

                <div className="mt-3">
                  <p className="text-[11px] font-bold text-slateDeep mb-1.5">
                    Select Age Size: <span className="text-cobaltPop">{modalSize}</span>
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {ALL_SIZES.map((s) => (
                      <button
                        key={s}
                        onClick={() => setModalSize(s)}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition ${
                          s === modalSize
                            ? "bg-cobaltPop text-white border-cobaltPop"
                            : "bg-sky-50 text-slate-700 border-sky-200 hover:border-cobaltPop"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button
                onClick={() => {
                  onAddToCart(quickViewItem.id, modalSize);
                  setQuickViewItem(null);
                }}
                className="w-full py-2.5 rounded-full bg-cobaltPop hover:bg-blue-700 text-white font-semibold text-xs shadow transition"
              >
                Add Size {modalSize} to Bag — {formatPrice(quickViewItem.price)}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}