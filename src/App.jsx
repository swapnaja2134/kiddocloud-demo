import { useState, useEffect } from "react";
import { ShieldCheck, Tag, RefreshCw, Truck, Sparkles, Phone, MapPin, CheckCircle2 } from "lucide-react";
import { products as initialProducts, comboItems, formatPrice } from "./data/products";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductCatalog from "./components/ProductCatalog";
import LookbookBento from "./components/LookbookBento";
import ShopTheLook from "./components/ShopTheLook";
import CartDrawer from "./components/CartDrawer";

const STORAGE_CART_KEY = "kiddocloud_cart_v1";
const STORAGE_WISH_KEY = "kiddocloud_wishlist_v1";

export default function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [ageFilter, setAgeFilter] = useState("All");
  const [maxPrice, setMaxPrice] = useState(5000);
  const [sortBy, setSortBy] = useState("featured");
  const [searchQuery, setSearchQuery] = useState("");
  const [wishlistOnly, setWishlistOnly] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState("");

  // Coupon form validation states
  const [contactInput, setContactInput] = useState("");
  const [contactError, setContactError] = useState("");
  const [couponUnlocked, setCouponUnlocked] = useState(false);

  // Persistent Wishlist
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_WISH_KEY);
      return saved ? new Set(JSON.parse(saved)) : new Set([2]);
    } catch {
      return new Set([2]);
    }
  });

  // Persistent Cart (keyed by productId + selected size)
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CART_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage errors
    }
    return [
      { ...initialProducts[0], size: "2-5Y", cartKey: "1-2-5Y", qty: 1 },
      { ...initialProducts[2], size: "0-2Y", cartKey: "3-0-2Y", qty: 1 },
    ];
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_WISH_KEY, JSON.stringify([...wishlist]));
    } catch {
      // ignore storage errors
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
        idx === comboItems.length - 1
          ? comboTotal - allocated
          : Math.round(item.price * 0.85);
      allocated += discountedPrice;
      addToCart(item.id, selectedSize, true, discountedPrice, `${item.title} (Combo)`);
    });

    notify(`✨ Added 3-Piece Combo (${selectedSize}) at 15% off!`);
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
        notify("💜 Saved to Wishlist");
      }
      return next;
    });
  };

  const handleSelectCategory = (cat) => {
    setActiveCategory(cat);
    setWishlistOnly(false);
    document.getElementById("new-arrivals")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSelectAgeAndScroll = (age) => {
    setAgeFilter(age);
    if (age !== "All") {
      document.getElementById("new-arrivals")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleCouponSubmit = (e) => {
    e.preventDefault();
    const val = contactInput.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
    const isPhone = /^(\+91[\-\s]?)?[6-9]\d{9}$/.test(val.replace(/\s+/g, ""));

    if (!isEmail && !isPhone) {
      setContactError("Please enter a valid email address or 10-digit Indian mobile number.");
      return;
    }

    setContactError("");
    setCouponUnlocked(true);
    setContactInput("");
    notify("🎉 Coupon CLOUD15 unlocked! Apply it in your Bag.");
  };

  const filteredProducts = initialProducts
    .filter((p) => {
      const matchCat = activeCategory === "All" || p.category === activeCategory;
      const matchAge = ageFilter === "All" || p.age === ageFilter;
      const matchPrice = p.price <= maxPrice;
      const matchSearch =
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchWish = !wishlistOnly || wishlist.has(p.id);
      return matchCat && matchAge && matchPrice && matchSearch && matchWish;
    })
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "newest") return Number(b.isNew) - Number(a.isNew);
      return 0;
    });

  const totalCartItems = cart.reduce((acc, item) => acc + item.qty, 0);

  return (
    <div className="min-h-screen relative overflow-x-hidden selection:bg-cobaltPop selection:text-white">
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="blur-[75px] opacity-65 absolute top-1/3 right-[-120px] w-[520px] h-[520px] rounded-full bg-sky-200/75" />
        <div className="blur-[75px] opacity-65 absolute bottom-[-100px] left-1/4 w-[500px] h-[500px] rounded-full bg-violet-200/75" />
      </div>

      {/* 1. Navigation Bar */}
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        wishlistCount={wishlist.size}
        wishlistOnly={wishlistOnly}
        onToggleWishlistFilter={() => {
          setWishlistOnly(!wishlistOnly);
          document.getElementById("new-arrivals")?.scrollIntoView({ behavior: "smooth" });
        }}
        cartCount={totalCartItems}
        onOpenCart={() => setCartOpen(true)}
      />

      {/* 2. Cohesive Dark Navy Hero */}
      <Hero
        activeAge={ageFilter}
        onSelectAge={handleSelectAgeAndScroll}
        onAddFeatured={(id, sz) => addToCart(id, sz)}
      />

      {/* 3. New Arrivals Catalog */}
      <ProductCatalog
        products={filteredProducts}
        activeCategory={activeCategory}
        setActiveCategory={(cat) => {
          setActiveCategory(cat);
          setWishlistOnly(false);
        }}
        ageFilter={ageFilter}
        setAgeFilter={setAgeFilter}
        maxPrice={maxPrice}
        setMaxPrice={setMaxPrice}
        sortBy={sortBy}
        setSortBy={setSortBy}
        wishlist={wishlist}
        wishlistOnly={wishlistOnly}
        onToggleWishlist={toggleWishlist}
        onAddToCart={(id, sz) => addToCart(id, sz)}
        onResetFilters={() => {
          setActiveCategory("All");
          setAgeFilter("All");
          setMaxPrice(5000);
          setSortBy("featured");
          setSearchQuery("");
          setWishlistOnly(false);
        }}
      />

      {/* 4. Shop by Category */}
      <LookbookBento onSelectCategory={handleSelectCategory} />

      {/* 5. 3-Piece Outfit Combo */}
      <ShopTheLook
        onAddSingle={(id, sz) => addToCart(id, sz)}
        onAddFullLook={handleAddFullCombo}
      />

      {/* 6. Comfort Promise & Quick Size Guide */}
      <section id="promise" className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="glass-card rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200/70 pb-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                Why Parents Love KiddoCloud
              </span>
              <h2 className="font-editorial text-2xl font-bold text-slateDeep mt-0.5">
                Comfort Promise & Quick Size Guide
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-semibold w-fit">
              <Truck className="w-3.5 h-3.5" aria-hidden="true" /> Free Delivery on ₹999 and above
            </span>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-100 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-slateDeep">100% Pure Soft Cotton</h3>
                <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                  Pre-washed, breathable cotton fabrics that stay gentle on kids' sensitive skin.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-sky-50/85 border border-sky-100 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-cobaltPop text-white flex items-center justify-center shrink-0">
                <Tag className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-slateDeep">Zero-Itch Printed Labels</h3>
                <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                  No scratchy neck tags or rough seams—kids stay comfy all day long.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-violet-50/85 border border-violet-100 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-violetPop text-white flex items-center justify-center shrink-0">
                <RefreshCw className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-slateDeep">15-Day Easy Size Swap</h3>
                <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                  Ordered the wrong size? Free doorstep exchange within 48 hours.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-white/90 border border-sky-100 p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="text-xs">
              <span className="font-bold text-slateDeep block">Not sure about the size?</span>
              <span className="text-slate-700">Tap an age group to filter matching outfits immediately:</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
              {[
                { age: "0-2Y", height: "Up to 92 cm" },
                { age: "2-5Y", height: "93 – 110 cm" },
                { age: "5-8Y", height: "111 – 128 cm" },
                { age: "8-12Y", height: "129 – 150 cm" },
              ].map((s) => {
                const isActive = ageFilter === s.age;
                return (
                  <button
                    key={s.age}
                    onClick={() => handleSelectAgeAndScroll(isActive ? "All" : s.age)}
                    className={`px-3 py-2 rounded-xl border transition group ${
                      isActive
                        ? "bg-cobaltPop text-white border-cobaltPop"
                        : "bg-sky-50/90 hover:bg-cobaltPop hover:text-white border-sky-200/80"
                    }`}
                  >
                    <span
                      className={`block text-xs font-bold ${
                        isActive ? "text-white" : "text-slateDeep group-hover:text-white"
                      }`}
                    >
                      {s.age}
                    </span>
                    <span
                      className={`block text-[10px] ${
                        isActive ? "text-sky-100" : "text-slate-600 group-hover:text-sky-100"
                      }`}
                    >
                      {s.height}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Pastel Mint Sky & Lavender Store Footer */}
      <footer className="border-t border-sky-200/80 bg-gradient-to-r from-emerald-50/90 via-sky-50/90 to-violet-50/90 backdrop-blur-md text-slate-700 mt-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 via-cobaltPop to-violetPop flex items-center justify-center text-white font-editorial font-bold text-lg">
                K
              </span>
              <span className="font-editorial text-xl font-bold text-slateDeep">
                Kiddo<span className="text-cobaltPop">Cloud</span>
              </span>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed max-w-xs">
              Everyday cotton outfits, party wear, and cozy night suits designed for kids aged 0–12 years.
            </p>
            <div className="space-y-1 text-xs text-slate-700 pt-1">
              <p className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-cobaltPop" aria-hidden="true" /> Pune, Maharashtra, India
              </p>
              <p className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" /> Parent Support: Mon–Sat, 10 AM – 7 PM
              </p>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slateDeep">Shop</h4>
            <ul className="space-y-1.5 text-xs text-slate-700">
              <li><button onClick={() => handleSelectCategory("Daily Wear")} className="hover:text-cobaltPop">Daily Wear</button></li>
              <li><button onClick={() => handleSelectCategory("Party & Ethnic")} className="hover:text-cobaltPop">Party & Ethnic</button></li>
              <li><button onClick={() => handleSelectCategory("Night Suits")} className="hover:text-cobaltPop">Night Suits</button></li>
              <li><button onClick={() => handleSelectCategory("School & Play")} className="hover:text-cobaltPop">School & Play</button></li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slateDeep">Quick Links</h4>
            <ul className="space-y-1.5 text-xs text-slate-700">
              <li><a href="#new-arrivals" className="hover:text-cobaltPop">New Arrivals</a></li>
              <li><a href="#categories" className="hover:text-cobaltPop">All Categories</a></li>
              <li><a href="#combo-offer" className="hover:text-cobaltPop">3-Piece Combo</a></li>
              <li><a href="#promise" className="hover:text-cobaltPop">Size Guide & Returns</a></li>
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slateDeep flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-violetPop" aria-hidden="true" /> Get 15% Off Your First Order
            </h4>
            <p className="text-xs text-slate-700">
              Enter your email or WhatsApp number to unlock coupon code <strong className="text-slateDeep">CLOUD15</strong>.
            </p>
            {couponUnlocked ? (
              <div className="p-3 rounded-xl bg-emerald-100/80 border border-emerald-300 text-emerald-900 text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-700" aria-hidden="true" />
                <span>Unlocked! Use code <strong>CLOUD15</strong> in your Shopping Bag.</span>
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
                    className="flex-1 px-3.5 py-2 rounded-xl bg-white border border-sky-200 text-xs text-slateDeep placeholder-slate-400 focus:outline-none focus:border-cobaltPop"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-cobaltPop hover:bg-violetPop text-white text-xs font-bold transition shrink-0"
                  >
                    Get Code
                  </button>
                </div>
                {contactError && <p className="text-[11px] text-rose-600 font-medium">{contactError}</p>}
              </form>
            )}
            <div className="flex flex-wrap gap-1.5 pt-2">
              {["UPI", "Cards", "NetBanking", "Cash on Delivery"].map((pay) => (
                <span
                  key={pay}
                  className="px-2 py-0.5 rounded bg-white/90 border border-sky-200 text-slate-700 text-[10px] font-semibold"
                >
                  {pay}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-sky-200/70 py-4 px-4 text-center text-[11px] text-slate-600">
          © 2026 KiddoCloud Kids' Apparel • All Rights Reserved
        </div>
      </footer>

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
          className="fixed bottom-5 right-5 z-50 bg-slate-900 border border-slate-700 text-white text-xs font-semibold px-4 py-3 rounded-2xl shadow-xl"
        >
          {toast}
        </div>
      )}
    </div>
  );
}