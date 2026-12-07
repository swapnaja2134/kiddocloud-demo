import { Search, Heart, ShoppingBag } from "lucide-react";

export default function Navbar({
  searchQuery,
  setSearchQuery,
  wishlistCount,
  wishlistOnly,
  onToggleWishlistFilter,
  cartCount,
  onOpenCart,
}) {
  return (
    <>
      <div className="bg-gradient-to-r from-emerald-500 via-cobaltPop to-violetPop text-white text-xs py-1.5 px-4 text-center font-medium">
        ✨ Free Delivery on orders ₹999 and above • Use code{" "}
        <span className="font-bold underline decoration-emerald-200">CLOUD15</span> for 15% Off
      </div>

      <header className="sticky top-0 z-40 glass-nav">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <a href="#" className="flex items-center gap-2.5 group shrink-0">
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 via-cobaltPop to-violetPop flex items-center justify-center text-white font-editorial font-bold text-lg shadow-sm group-hover:scale-105 transition">
              K
            </span>
            <div>
              <span className="font-editorial text-xl font-bold tracking-tight text-slateDeep">
                Kiddo<span className="text-cobaltPop">Cloud</span>
              </span>
              <span className="hidden sm:block text-[9px] uppercase tracking-[0.18em] text-slate-600 font-semibold -mt-1">
                Kids' Clothing Store
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-xs font-bold text-slate-700">
            <a href="#new-arrivals" className="hover:text-cobaltPop transition">New Arrivals</a>
            <a href="#categories" className="hover:text-cobaltPop transition">Categories</a>
            <a href="#combo-offer" className="hover:text-cobaltPop transition">3-Piece Combo</a>
            <a href="#promise" className="hover:text-cobaltPop transition">Size & Quality</a>
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden lg:flex items-center bg-white/90 border border-sky-200 rounded-full px-3 py-1.5 w-52 focus-within:border-cobaltPop transition">
              <Search className="w-3.5 h-3.5 text-slate-500 mr-2" aria-hidden="true" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search kids outfits"
                placeholder="Search outfits, kurtas..."
                className="bg-transparent text-xs text-slateDeep placeholder-slate-400 focus:outline-none w-full"
              />
            </div>

            <button
              onClick={onToggleWishlistFilter}
              aria-label={wishlistOnly ? "Show all products" : `View saved wishlist (${wishlistCount} items)`}
              className={`relative p-2 rounded-full border transition ${
                wishlistOnly
                  ? "bg-violetPop text-white border-violetPop"
                  : "bg-white/90 hover:bg-violet-50 border-violet-200 text-slate-700"
              }`}
            >
              <Heart className="w-4 h-4" aria-hidden="true" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-violetPop text-white text-[10px] font-bold flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              onClick={onOpenCart}
              aria-label={`Open shopping bag with ${cartCount} items`}
              className="flex items-center gap-1.5 bg-cobaltPop hover:bg-blue-700 text-white px-3.5 py-2 rounded-full text-xs font-bold shadow-sm transition"
            >
              <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Bag</span>
              <span className="bg-violetPop text-white text-[11px] font-bold px-1.5 py-0.2 rounded-full">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}