import { Home, LayoutGrid, Heart, ShoppingBag, MessageCircle } from "lucide-react";
import { WHATSAPP_NUMBER } from "../data/products";

export default function MobileBottomNav({
  wishlistCount,
  wishlistOnly,
  onToggleWishlist,
  cartCount,
  onOpenCart,
  onResetHome,
}) {
  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hi KiddoCloud Pune! I'd like to explore your kids' cotton collection."
  )}`;

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-stone-200 shadow-[0_-2px_10px_rgba(0,0,0,0.06)]"
    >
      <div className="grid grid-cols-5 h-14">
        {/* 1. Home */}
        <button
          onClick={onResetHome}
          className="flex flex-col items-center justify-center gap-0.5 text-inkDark hover:text-coralBrand active:text-coralBrand transition"
        >
          <Home className="w-4 h-4" aria-hidden="true" />
          <span className="text-[10px] font-bold">Home</span>
        </button>

        {/* 2. Categories */}
        <a
          href="#categories"
          className="flex flex-col items-center justify-center gap-0.5 text-stone-600 hover:text-coralBrand transition"
        >
          <LayoutGrid className="w-4 h-4" aria-hidden="true" />
          <span className="text-[10px] font-bold">Categories</span>
        </a>

        {/* 3. Wishlist */}
        <button
          onClick={onToggleWishlist}
          className={`relative flex flex-col items-center justify-center gap-0.5 transition ${
            wishlistOnly ? "text-coralBrand" : "text-stone-600 hover:text-coralBrand"
          }`}
        >
          <div className="relative">
            <Heart
              className={`w-4 h-4 ${wishlistOnly ? "fill-coralBrand text-coralBrand" : ""}`}
              aria-hidden="true"
            />
            {wishlistCount > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-[15px] h-[15px] px-1 rounded-full bg-mustardPop text-inkDark text-[9px] font-extrabold flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </div>
          <span className="text-[10px] font-bold">Wishlist</span>
        </button>

        {/* 4. Bag */}
        <button
          onClick={onOpenCart}
          className="relative flex flex-col items-center justify-center gap-0.5 text-stone-600 hover:text-coralBrand transition"
        >
          <div className="relative">
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-[15px] h-[15px] px-1 rounded-full bg-coralBrand text-white text-[9px] font-extrabold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </div>
          <span className="text-[10px] font-bold">Bag</span>
        </button>

        {/* 5. WhatsApp */}
        <a
          href={waUrl}
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 text-whatsappGreen hover:bg-green-50 transition"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          <span className="text-[10px] font-extrabold">WhatsApp</span>
        </a>
      </div>
    </nav>
  );
}