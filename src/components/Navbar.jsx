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
      <div className="bg-gradient-to-r from-emerald-600 via-cobaltPop to-violetPop text-white text-xs py-1.5 px-4 text-center font-medium">
        ✨ Free Delivery on orders ₹999 and above • Use code{" "}
        <span className="font-bold underline decoration-emerald-200">CLOUD15</span> for 15% Off
      </div>

      <header className="sticky top-0 z-40 bg-slate-900 border-b border-slate-800 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <a href="#" className="flex items-center gap-2.5 group shrink-0">
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 via-sky-400 to-violet-400 flex items-center justify-center text-slate-950 font-editorial font-bold text-lg shadow-sm group-hover:scale-105 transition">
              K
            </span>
            <div>
              <span className="font-editorial text-xl font-bold tracking-tight text-white">
                Kiddo<span className="text-sky-400">Cloud</span>
              </span>
              <span className="hidden sm:block text-[9px] uppercase tracking-[0.18em] text-slate-400 font-semibold -mt-1">
                Kids' Clothing Store
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-slate-300">
            <a href="#new-arrivals" className="hover:text-sky-400 transition">New Arrivals</a>
            <a href="#categories" className="hover:text-sky-400 transition">Categories</a>
            <a href="#combo-offer" className="hover:text-sky-400 transition">3-Piece Combo</a>
            <a href="#promise" className="hover:text-sky-400 transition">Size & Quality</a>
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden lg:flex items-center bg-slate-800 border border-slate-700 rounded-full px-3 py-1.5 w-52 focus-within:border-sky-400 transition">
              <Search className="w-3.5 h-3.5 text-slate-400 mr-2" aria-hidden="true" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search kids outfits"
                placeholder="Search outfits, kurtas..."
                className="bg-transparent text-xs text-white placeholder-slate-400 focus:outline-none w-full"
              />
            </div>

            <button
              onClick={onToggleWishlistFilter}
              aria-label={wishlistOnly ? "Show all products" : `View saved wishlist (${wishlistCount} items)`}
              className={`relative p-2 rounded-full border transition ${
                wishlistOnly
                  ? "bg-violetPop text-white border-violetPop"
                  : "bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-200"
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
              className="flex items-center gap-1.5 bg-sky-500 hover:bg-sky-400 text-slate-950 px-3.5 py-2 rounded-full text-xs font-bold shadow transition"
            >
              <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Bag</span>
              <span className="bg-slate-900 text-white text-[11px] font-bold px-1.5 py-0.2 rounded-full">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}