import { useState } from "react";
import { Heart, X, MessageCircle, Ruler } from "lucide-react";
import { ALL_SIZES, formatPrice, getWhatsAppOrderUrl } from "../data/products";

export default function SuggestedProducts({
  products,
  activeCategory,
  ageFilter,
  setAgeFilter,
  sortBy,
  setSortBy,
  wishlist,
  wishlistOnly,
  onToggleWishlist,
  onAddToCart,
  onOpenSizeGuide,
  onResetFilters,
}) {
  const [quickViewItem, setQuickViewItem] = useState(null);
  const [modalSize, setModalSize] = useState("2-5Y");
  const [sizePickerProductId, setSizePickerProductId] = useState(null);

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
    <section id="suggested" className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Header + Inline "Shop by Age" Chips + Sort */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-inkDark">
            {wishlistOnly ? "Your Saved Wishlist" : "Suggested for You"}
          </h2>
          <p className="text-xs sm:text-sm text-stone-700 mt-0.5">
            {activeCategory !== "All"
              ? `Showing ${activeCategory} outfits`
              : "Soft, breathable cotton picks loved by Pune parents."}
          </p>
        </div>

        {/* Inline Age Filter Chips + Size Chart + Sort */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-extrabold text-stone-700">Shop by age:</span>
          {ALL_SIZES.map((age) => {
            const isActive = ageFilter === age;
            return (
              <button
                key={age}
                onClick={() => setAgeFilter(isActive ? "All" : age)}
                aria-pressed={isActive}
                className={`px-3 py-1.5 rounded-lg text-xs font-extrabold border transition ${
                  isActive
                    ? "bg-coralBrand text-white border-coralBrand shadow-sm"
                    : "bg-white hover:bg-sandBand/60 text-inkDark border-stone-300"
                }`}
              >
                {age.replace("Y", " yrs")}
              </button>
            );
          })}

          <button
            onClick={onOpenSizeGuide}
            className="px-2.5 py-1.5 rounded-lg bg-white border border-stone-300 hover:border-coralBrand text-xs font-extrabold text-inkDark flex items-center gap-1 transition"
          >
            <Ruler className="w-3.5 h-3.5 text-coralBrand" aria-hidden="true" /> Size Chart
          </button>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort products"
            className="px-2.5 py-1.5 rounded-lg bg-white border border-stone-300 text-xs font-extrabold text-inkDark focus:outline-none focus:border-coralBrand"
          >
            <option value="featured">Sort: Popular</option>
            <option value="newest">Newest First</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>

          {(activeCategory !== "All" || ageFilter !== "All" || wishlistOnly) && (
            <button
              onClick={onResetFilters}
              className="text-xs font-extrabold text-coralBrand hover:underline px-1"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Product Grid or Empty State */}
      {products.length === 0 ? (
        <div className="bg-white border border-stone-200 rounded-2xl p-10 text-center space-y-2">
          <p className="font-display text-xl font-bold text-inkDark">No outfits for this filter</p>
          <p className="text-xs text-stone-600">
            Try clearing your age or category filter to see all available styles.
          </p>
          <button
            onClick={onResetFilters}
            className="mt-2 px-5 py-2 rounded-lg bg-coralBrand hover:bg-coralDark text-white text-xs font-extrabold transition"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {products.map((p) => {
            const isSaved = wishlist.has(p.id);
            const showSizePicker = sizePickerProductId === p.id;
            const selectedSizeForWa = ageFilter !== "All" ? ageFilter : p.age;

            return (
              <div
                key={p.id}
                className="bg-white rounded-xl border border-stone-200 hover:border-coralBrand/60 hover:shadow-md transition flex flex-col group overflow-hidden"
              >
                <div
                  onClick={() => openDetails(p)}
                  className="cursor-pointer relative h-52 overflow-hidden bg-stone-100 border-b border-stone-100 shrink-0"
                >
                  <img
                    src={p.img}
                    alt={p.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                  {p.badge && (
                    <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded bg-mustardPop text-inkDark text-[10px] font-extrabold uppercase shadow-sm">
                      {p.badge}
                    </span>
                  )}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleWishlist(p.id);
                    }}
                    title={isSaved ? "Remove from Wishlist" : "Save to Wishlist"}
                    aria-label={isSaved ? `Remove ${p.title} from wishlist` : `Save ${p.title} to wishlist`}
                    className="absolute top-2.5 right-2.5 w-8 h-8 rounded-lg bg-white/95 border border-stone-200 flex items-center justify-center hover:border-coralBrand transition"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        isSaved ? "fill-coralBrand text-coralBrand" : "text-stone-600"
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                <div className="p-3.5 flex-1 flex flex-col justify-between space-y-2.5">
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-bold">
                      <span className="text-tealAccent">{p.category}</span>
                      <span className="text-stone-500">Age {p.age}</span>
                    </div>
                    <h3
                      onClick={() => openDetails(p)}
                      className="cursor-pointer font-display text-sm sm:text-base font-bold text-inkDark mt-1 line-clamp-2 min-h-[2.5rem] leading-snug hover:text-coralBrand transition"
                    >
                      {p.title}
                    </h3>
                    <p className="text-[11px] text-stone-500 mt-0.5">100% Cotton • COD Available</p>
                  </div>

                  {showSizePicker ? (
                    <div className="pt-2 border-t border-stone-200 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-extrabold text-inkDark">Select Size:</span>
                        <button
                          onClick={() => setSizePickerProductId(null)}
                          className="text-[10px] font-bold text-stone-500 hover:text-inkDark"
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
                            className="py-1 rounded bg-creamBg hover:bg-coralBrand hover:text-white border border-stone-300 text-[10px] font-extrabold text-inkDark transition"
                          >
                            {sz}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="pt-2 border-t border-stone-100 flex items-center justify-between">
                      <span className="text-base font-extrabold text-inkDark">
                        {formatPrice(p.price)}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <a
                          href={getWhatsAppOrderUrl(p.title, selectedSizeForWa, p.price)}
                          target="_blank"
                          rel="noreferrer"
                          title="Order on WhatsApp"
                          aria-label={`Order ${p.title} on WhatsApp`}
                          className="p-1.5 rounded-lg bg-green-50 hover:bg-whatsappGreen text-whatsappGreen hover:text-white border border-green-300 transition"
                        >
                          <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                        <button
                          onClick={() => handleQuickAddClick(p)}
                          className="px-3 py-1.5 rounded-lg bg-coralBrand hover:bg-coralDark text-white text-xs font-extrabold transition"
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

      {/* Product Details Modal */}
      {quickViewItem && (
        <div className="fixed inset-0 z-50 bg-stone-950/50 flex items-center justify-center p-4">
          <div className="bg-creamBg border border-stone-300 rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl grid sm:grid-cols-2 relative">
            <button
              onClick={() => setQuickViewItem(null)}
              aria-label="Close product details"
              className="absolute top-3 right-3 z-10 w-8 h-8 rounded-lg bg-white border border-stone-300 text-inkDark flex items-center justify-center"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
            <div className="bg-stone-100 h-56 sm:h-auto border-b sm:border-b-0 sm:border-r border-stone-200">
              <img src={quickViewItem.img} alt={quickViewItem.alt} className="w-full h-full object-cover" />
            </div>
            <div className="p-5 flex flex-col justify-between space-y-4">
              <div>
                <span className="text-[11px] font-extrabold uppercase text-tealAccent">
                  {quickViewItem.category}
                </span>
                <h3 className="font-display text-xl font-bold text-inkDark mt-1">
                  {quickViewItem.title}
                </h3>
                <p className="text-lg font-extrabold text-coralBrand mt-0.5">
                  {formatPrice(quickViewItem.price)}
                </p>
                <p className="text-xs text-stone-700 leading-relaxed mt-2">{quickViewItem.desc}</p>

                <div className="mt-3">
                  <div className="flex items-center justify-between mb-1.5">
                    <p className="text-[11px] font-extrabold text-inkDark">
                      Size: <span className="text-coralBrand">{modalSize}</span>
                    </p>
                    <button
                      onClick={() => {
                        setQuickViewItem(null);
                        onOpenSizeGuide();
                      }}
                      className="text-[11px] font-bold text-tealAccent underline"
                    >
                      View Size Chart
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {ALL_SIZES.map((s) => (
                      <button
                        key={s}
                        onClick={() => setModalSize(s)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold border transition ${
                          s === modalSize
                            ? "bg-coralBrand text-white border-coralBrand"
                            : "bg-white text-inkDark border-stone-300 hover:border-coralBrand"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <button
                  onClick={() => {
                    onAddToCart(quickViewItem.id, modalSize);
                    setQuickViewItem(null);
                  }}
                  className="w-full py-2.5 rounded-xl bg-coralBrand hover:bg-coralDark text-white font-extrabold text-xs shadow-[0_3px_0_#B8402E] transition"
                >
                  Add Size {modalSize} to Bag — {formatPrice(quickViewItem.price)}
                </button>
                <a
                  href={getWhatsAppOrderUrl(quickViewItem.title, modalSize, quickViewItem.price)}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2 rounded-xl bg-whatsappGreen hover:bg-green-700 text-white font-extrabold text-xs flex items-center justify-center gap-1.5 transition"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" /> Order on WhatsApp (COD)
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}