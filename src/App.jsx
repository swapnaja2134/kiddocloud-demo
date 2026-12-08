import { useState, useEffect } from "react";
import { ShieldCheck, Tag, RefreshCw, Truck, Phone, MapPin, CheckCircle2, X, MessageCircle } from "lucide-react";
import { products as initialProducts, comboItems, WHATSAPP_NUMBER } from "./data/products";
import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import Categories from "./components/Categories";
import SuggestedProducts from "./components/SuggestedProducts";
import OfferSection from "./components/OfferSection";
import CartDrawer from "./components/CartDrawer";
import MobileBottomNav from "./components/MobileBottomNav";

const STORAGE_CART_KEY = "kiddocloud_cart_v3";
const STORAGE_WISH_KEY = "kiddocloud_wishlist_v3";

export default function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [ageFilter, setAgeFilter] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [searchQuery, setSearchQuery] = useState("");
  const [wishlistOnly, setWishlistOnly] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [toast, setToast] = useState("");

  const [contactInput, setContactInput] = useState("");
  const [contactError, setContactError] = useState("");
  const [couponUnlocked, setCouponUnlocked] = useState(false);

  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_WISH_KEY);
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });

  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CART_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_WISH_KEY, JSON.stringify([...wishlist]));
    } catch {
      // ignore
    }
  }, [wishlist]);

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2600);
  };

  const addToCart = (id, selectedSize, silent = false, customPrice = null, customTitle = null) => {
    const product = initialProducts.find((p) => p.id === id);
    if (!product) return;
    const size = selectedSize || product.age;
    const price = customPrice ?? product.price;
    const title = customTitle ?? product.title;
    const cartKey = `${id}-${size}-${price}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.cartKey === cartKey);
      if (existing) {
        return prev.map((item) => (item.cartKey === cartKey ? { ...item, qty: item.qty + 1 } : item));
      }
      return [...prev, { ...product, title, price, size, cartKey, qty: 1 }];
    });

    if (!silent) notify(`Added "${title}" (${size}) to your Bag`);
  };

  const handleAddFullCombo = (selectedSize) => {
    const original = comboItems.reduce((sum, item) => sum + item.price, 0);
    const comboTotal = Math.round(original * 0.85);
    let allocated = 0;

    comboItems.forEach((item, idx) => {
      const discountedPrice =
        idx === comboItems.length - 1 ? comboTotal - allocated : Math.round(item.price * 0.85);
      allocated += discountedPrice;
      addToCart(item.id, selectedSize, true, discountedPrice, `${item.title} (Combo)`);
    });

    notify(`Added 3-Piece Combo (${selectedSize}) at 15% off!`);
    setCartOpen(true);
  };

  const updateQty = (cartKey, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.cartKey === cartKey ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const toggleWishlist = (id) => {
    setWishlist((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
        notify("Removed from Wishlist");
      } else {
        next.add(id);
        notify("Saved to Wishlist");
      }
      return next;
    });
  };

  const handleSelectCategory = (cat) => {
    setActiveCategory(cat);
    setWishlistOnly(false);
    document.getElementById("suggested")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleResetHome = () => {
    setActiveCategory("All");
    setAgeFilter("All");
    setWishlistOnly(false);
    setSearchQuery("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCouponSubmit = (e) => {
    e.preventDefault();
    const val = contactInput.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
    const isPhone = /^(\+91[\-\s]?)?[6-9]\d{9}$/.test(val.replace(/\s+/g, ""));

    if (!isEmail && !isPhone) {
      setContactError("Enter a valid email or 10-digit Indian mobile number.");
      return;
    }

    setContactError("");
    setCouponUnlocked(true);
    setContactInput("");
    notify("Coupon CLOUD15 unlocked! Apply it in your Bag.");
  };

  const filteredProducts = initialProducts
    .filter((p) => {
      const matchCat = activeCategory === "All" || p.category === activeCategory;
      const matchAge = ageFilter === "All" || p.age === ageFilter;
      const matchSearch =
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchWish = !wishlistOnly || wishlist.has(p.id);
      return matchCat && matchAge && matchSearch && matchWish;
    })
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "newest") return Number(b.isNew) - Number(a.isNew);
      return 0;
    });

  const totalCartItems = cart.reduce((acc, item) => acc + item.qty, 0);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-creamBg text-inkDark pb-14 md:pb-0 selection:bg-coralBrand selection:text-white">
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        wishlistCount={wishlist.size}
        wishlistOnly={wishlistOnly}
        onToggleWishlistFilter={() => {
          setWishlistOnly(!wishlistOnly);
          document.getElementById("suggested")?.scrollIntoView({ behavior: "smooth" });
        }}
        cartCount={totalCartItems}
        onOpenCart={() => setCartOpen(true)}
        onOpenSizeGuide={() => setSizeGuideOpen(true)}
      />

      {/* 1. Banner */}
      <Banner />

      {/* 2. Categories */}
      <Categories activeCategory={activeCategory} onSelectCategory={handleSelectCategory} />

      {/* 3. Suggested Products */}
      <SuggestedProducts
        products={filteredProducts}
        activeCategory={activeCategory}
        ageFilter={ageFilter}
        setAgeFilter={setAgeFilter}
        sortBy={sortBy}
        setSortBy={setSortBy}
        wishlist={wishlist}
        wishlistOnly={wishlistOnly}
        onToggleWishlist={toggleWishlist}
        onAddToCart={(id, sz) => addToCart(id, sz)}
        onOpenSizeGuide={() => setSizeGuideOpen(true)}
        onResetFilters={() => {
          setActiveCategory("All");
          setAgeFilter("All");
          setSortBy("featured");
          setSearchQuery("");
          setWishlistOnly(false);
        }}
      />

      {/* 4. Offer Section */}
      <OfferSection
        onAddSingle={(id, sz) => addToCart(id, sz)}
        onAddFullLook={handleAddFullCombo}
        onNotify={notify}
      />

      {/* 5. Slim Trust Strip */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
        <div className="bg-white border border-stone-200 rounded-xl px-5 py-4 grid grid-cols-1 sm:grid-cols-3 gap-4 shadow-sm">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-tealAccent shrink-0" aria-hidden="true" />
            <div>
              <p className="text-xs font-extrabold text-inkDark">100% Pure Soft Cotton</p>
              <p className="text-[11px] text-stone-600">Pre-washed & gentle on sensitive skin</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Tag className="w-6 h-6 text-coralBrand shrink-0" aria-hidden="true" />
            <div>
              <p className="text-xs font-extrabold text-inkDark">Tag-Free Necklines</p>
              <p className="text-[11px] text-stone-600">Zero scratchy labels or stiff seams</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <RefreshCw className="w-6 h-6 text-mustardPop shrink-0" aria-hidden="true" />
            <div>
              <p className="text-xs font-extrabold text-inkDark">15-Day Easy Size Swap</p>
              <p className="text-[11px] text-stone-600">Quick exchange if your child grows fast</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Light Warm Sand Store Footer */}
      <footer className="bg-sandBand/65 border-t border-amber-200/80 text-stone-700 mt-4">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 space-y-2.5">
            <span className="font-display text-xl font-bold text-inkDark block">
              Kiddo<span className="text-coralBrand">Cloud</span>
            </span>
            <p className="text-xs text-stone-700 leading-relaxed max-w-xs">
              Pune’s soft cotton kidswear studio. Everyday sets, festive wear, and night suits for ages 0–12.
            </p>
            <div className="space-y-1 text-xs text-stone-700 pt-1 font-semibold">
              <p className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-coralBrand" aria-hidden="true" /> Pune, Maharashtra
              </p>
              <p className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-whatsappGreen" aria-hidden="true" /> WhatsApp & Call: Mon–Sat, 10 AM – 7 PM
              </p>
              <p className="flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-tealAccent" aria-hidden="true" /> Cash on Delivery Available
              </p>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-2">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-inkDark">Shop</h4>
            <ul className="space-y-1.5 text-xs text-stone-700 font-semibold">
              <li><button onClick={() => handleSelectCategory("Daily Wear")} className="hover:text-coralBrand">Daily Wear</button></li>
              <li><button onClick={() => handleSelectCategory("Party & Ethnic")} className="hover:text-coralBrand">Party & Ethnic</button></li>
              <li><button onClick={() => handleSelectCategory("Night Suits")} className="hover:text-coralBrand">Night Suits</button></li>
              <li><button onClick={() => handleSelectCategory("School & Play")} className="hover:text-coralBrand">School & Play</button></li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-2">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-inkDark">Help</h4>
            <ul className="space-y-1.5 text-xs text-stone-700 font-semibold">
              <li><button onClick={() => setSizeGuideOpen(true)} className="hover:text-coralBrand">Size Guide</button></li>
              <li><a href="#offer" className="hover:text-coralBrand">3-Piece Combo</a></li>
              <li>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-coralBrand inline-flex items-center gap-1"
                >
                  <MessageCircle className="w-3 h-3 text-whatsappGreen" /> WhatsApp Support
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-2.5">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-inkDark">
              Unlock 15% Off First Order
            </h4>
            <p className="text-xs text-stone-700">
              Enter your email or WhatsApp number for code <strong className="text-coralBrand">CLOUD15</strong>.
            </p>
            {couponUnlocked ? (
              <div className="p-2.5 rounded-lg bg-emerald-100 border border-emerald-300 text-tealAccent text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Unlocked! Use code <strong>CLOUD15</strong> in your Bag.</span>
              </div>
            ) : (
              <form onSubmit={handleCouponSubmit} noValidate className="space-y-1.5 pt-1">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={contactInput}
                    onChange={(e) => {
                      setContactInput(e.target.value);
                      if (contactError) setContactError("");
                    }}
                    aria-label="Email or WhatsApp number"
                    placeholder="Email or 10-digit mobile"
                    className="flex-1 min-w-0 px-3 py-2 rounded-lg bg-white border border-amber-300 text-xs text-inkDark placeholder-stone-400 focus:outline-none focus:border-coralBrand"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-coralBrand hover:bg-coralDark text-white text-xs font-extrabold transition shrink-0"
                  >
                    Get Code
                  </button>
                </div>
                {contactError && <p className="text-[11px] text-rose-600 font-semibold">{contactError}</p>}
              </form>
            )}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {["Cash on Delivery", "UPI", "Cards", "NetBanking"].map((pay) => (
                <span
                  key={pay}
                  className="px-2 py-0.5 rounded bg-white border border-amber-200 text-stone-700 text-[10px] font-bold"
                >
                  {pay}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-amber-200/70 py-4 px-4 text-center text-[11px] text-stone-600 font-semibold">
          © 2026 KiddoCloud Kids' Apparel • Pune, India
        </div>
      </footer>

      {/* Flipkart-Style Sticky Mobile Bottom Navbar */}
      <MobileBottomNav
        wishlistCount={wishlist.size}
        wishlistOnly={wishlistOnly}
        onToggleWishlist={() => {
          setWishlistOnly(!wishlistOnly);
          document.getElementById("suggested")?.scrollIntoView({ behavior: "smooth" });
        }}
        cartCount={totalCartItems}
        onOpenCart={() => setCartOpen(true)}
        onResetHome={handleResetHome}
      />

      {/* Size Guide Popup Modal */}
      {sizeGuideOpen && (
        <div className="fixed inset-0 z-50 bg-stone-950/50 flex items-center justify-center p-4">
          <div className="bg-creamBg border border-stone-300 rounded-2xl max-w-md w-full p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-stone-200 pb-3">
              <h3 className="font-display text-xl font-bold text-inkDark">Kids' Size Guide</h3>
              <button
                onClick={() => setSizeGuideOpen(false)}
                aria-label="Close size guide"
                className="w-8 h-8 rounded-lg bg-white border border-stone-300 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-stone-700">
              Our cotton outfits have a relaxed comfort fit. If your child is between sizes, pick the next size up.
            </p>
            <table className="w-full text-left text-xs border-collapse bg-white rounded-lg overflow-hidden border border-stone-200">
              <thead>
                <tr className="bg-sandBand text-inkDark font-extrabold">
                  <th className="p-2.5 border-b border-stone-200">Age Group</th>
                  <th className="p-2.5 border-b border-stone-200">Height</th>
                  <th className="p-2.5 border-b border-stone-200">Chest</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 font-semibold text-stone-700">
                <tr><td className="p-2.5 font-extrabold text-inkDark">0–2 Years</td><td className="p-2.5">Up to 92 cm</td><td className="p-2.5">50–53 cm</td></tr>
                <tr><td className="p-2.5 font-extrabold text-inkDark">2–5 Years</td><td className="p-2.5">93 – 110 cm</td><td className="p-2.5">54–58 cm</td></tr>
                <tr><td className="p-2.5 font-extrabold text-inkDark">5–8 Years</td><td className="p-2.5">111 – 128 cm</td><td className="p-2.5">59–64 cm</td></tr>
                <tr><td className="p-2.5 font-extrabold text-inkDark">8–12 Years</td><td className="p-2.5">129 – 150 cm</td><td className="p-2.5">65–74 cm</td></tr>
              </tbody>
            </table>
            <button
              onClick={() => setSizeGuideOpen(false)}
              className="w-full py-2.5 rounded-xl bg-coralBrand hover:bg-coralDark text-white font-extrabold text-xs shadow-[0_3px_0_#B8402E]"
            >
              Got It
            </button>
          </div>
        </div>
      )}

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQty={updateQty}
        onNotify={notify}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-16 md:bottom-5 right-4 z-50 bg-inkDark border border-mustardPop text-white text-xs font-extrabold px-4 py-3 rounded-xl shadow-lg"
        >
          {toast}
        </div>
      )}
    </div>
  );
}