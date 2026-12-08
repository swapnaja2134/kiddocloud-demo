import { useState, useEffect } from "react";
import { Search, Heart, ShoppingBag, MessageCircle, Ruler } from "lucide-react";
import { WHATSAPP_NUMBER } from "../data/products";

export default function Navbar({
  searchQuery,
  setSearchQuery,
  wishlistCount,
  wishlistOnly,
  onToggleWishlistFilter,
  cartCount,
  onOpenCart,
  onOpenSizeGuide,
}) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const generalWaUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hi KiddoCloud Pune! I'd like help choosing an outfit for my child."
  )}`;

  return (
    <>
      <div className="bg-tealAccent text-white text-[11px] sm:text-xs py-1.5 px-3 text-center font-semibold tracking-wide">
        Pune’s Soft Cotton Kidswear • Cash on Delivery • Free Shipping ₹999+
      </div>

      <header
        className={`sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-stone-200 transition-all duration-200 ${
          scrolled ? "shadow-sm" : ""
        }`}
      >
        <div
          className={`max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-2 transition-all duration-200 ${
            scrolled ? "h-12" : "h-16"
          }`}
        >
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 group min-w-0">
            <svg
              width={scrolled ? "28" : "34"}
              height={scrolled ? "28" : "34"}
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="shrink-0 transition-all duration-200"
            >
              <rect width="40" height="40" rx="10" fill="#E85D4A" />
              <path
                d="M12 27H28C30.2091 27 32 25.2091 32 23C32 20.9554 30.4658 19.2692 28.4858 19.0297C27.812 15.6025 24.7918 13 21.1667 13C17.8712 13 15.1074 15.149 14.1322 18.1257C11.7977 18.5269 10 20.5567 10 23C10 25.2091 11.7909 27 14 27"
                fill="#FFFBF5"
              />
              <path d="M21 15L24 19L21 23L18 19L21 15Z" fill="#F59E0B" />
            </svg>
            <div className="min-w-0">
              <span
                className={`font-display font-bold tracking-tight text-inkDark block leading-none truncate transition-all ${
                  scrolled ? "text-base sm:text-lg" : "text-lg sm:text-xl"
                }`}
              >
                Kiddo<span className="text-coralBrand">Cloud</span>
              </span>
              {!scrolled && (
                <span className="text-[9px] sm:text-[10px] font-bold text-stone-500 tracking-wide block mt-0.5 truncate">
                  Pune’s soft cotton kidswear
                </span>
              )}
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 text-xs font-extrabold text-stone-700">
            <a href="#categories" className="hover:text-coralBrand transition">Categories</a>
            <a href="#suggested" className="hover:text-coralBrand transition">Suggested for You</a>
            <a href="#offer" className="hover:text-coralBrand transition">Combo Offer</a>
            <button onClick={onOpenSizeGuide} className="hover:text-coralBrand transition flex items-center gap-1">
              <Ruler className="w-3.5 h-3.5 text-coralBrand" aria-hidden="true" /> Size Guide
            </button>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <div className="flex items-center bg-stone-50 border border-stone-200 rounded-lg px-2.5 py-1 w-32 sm:w-44 focus-within:border-coralBrand focus-within:bg-white transition">
              <Search className="w-3.5 h-3.5 text-stone-400 mr-1.5 shrink-0" aria-hidden="true" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search outfits"
                placeholder="Search sets..."
                className="bg-transparent text-xs text-inkDark placeholder-stone-400 focus:outline-none w-full"
              />
            </div>

            <a
              href={generalWaUrl}
              target="_blank"
              rel="noreferrer"
              title="Order on WhatsApp"
              aria-label="Order on WhatsApp"
              className="hidden md:inline-flex items-center gap-1.5 bg-whatsappGreen hover:bg-green-700 text-white px-3 py-1.5 rounded-lg text-xs font-extrabold transition"
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>

            <button
              onClick={onToggleWishlistFilter}
              title={wishlistOnly ? "Show all products" : "Saved Wishlist"}
              aria-label={wishlistOnly ? "Show all products" : `View saved wishlist (${wishlistCount} items)`}
              className={`hidden md:flex relative p-1.5 rounded-lg border transition ${
                wishlistOnly
                  ? "bg-coralBrand text-white border-coralBrand"
                  : "bg-white hover:bg-stone-100 border-stone-200 text-inkDark"
              }`}
            >
              <Heart className="w-4 h-4" aria-hidden="true" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-mustardPop text-inkDark text-[10px] font-extrabold flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              onClick={onOpenCart}
              aria-label={`Open shopping bag with ${cartCount} items`}
              className="hidden md:flex items-center gap-1.5 bg-inkDark hover:bg-stone-800 text-white px-3 py-1.5 rounded-lg text-xs font-extrabold transition"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-mustardPop" aria-hidden="true" />
              <span>Bag</span>
              <span className="bg-coralBrand text-white text-[11px] font-extrabold px-1.5 rounded">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}