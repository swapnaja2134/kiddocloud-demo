import { useState } from "react";
import { X } from "lucide-react";
import { formatPrice } from "../data/products";

export default function CartDrawer({ isOpen, onClose, cart, onUpdateQty, onNotify }) {
  const [promoCode, setPromoCode] = useState("");
  const [discountRate, setDiscountRate] = useState(0);

  if (!isOpen) return null;

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const finalTotal = Math.round(subtotal * (1 - discountRate));
  const freeShippingTarget = 999;
  const shippingPct = Math.min(100, Math.round((subtotal / freeShippingTarget) * 100));

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === "CLOUD15") {
      setDiscountRate(0.15);
      onNotify("15% CLOUD15 discount applied!");
    } else {
      onNotify("Enter CLOUD15 for 15% off");
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/50 flex justify-end">
      <div className="w-full max-w-md bg-creamBg border-l-2 border-inkDark h-full flex flex-col justify-between p-5">
        <div>
          <div className="flex items-center justify-between pb-3 border-b-2 border-stone-200">
            <h3 className="font-display text-xl font-bold text-inkDark">Your Shopping Bag</h3>
            <button
              onClick={onClose}
              aria-label="Close shopping bag"
              className="w-8 h-8 rounded-lg bg-white border border-stone-300 text-inkDark flex items-center justify-center"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-3 p-3 rounded-xl bg-sandBand/70 border border-amber-300">
            <p className="text-xs font-extrabold text-inkDark mb-1.5">
              {subtotal >= freeShippingTarget
                ? "You unlocked FREE Delivery!"
                : `Add ${formatPrice(freeShippingTarget - subtotal)} more for FREE Delivery`}
            </p>
            <div className="w-full h-2 rounded-full bg-white border border-stone-300 overflow-hidden">
              <div
                className="h-full bg-tealAccent transition-all duration-300"
                style={{ width: `${shippingPct}%` }}
              />
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto py-3 space-y-2.5">
          {cart.length === 0 ? (
            <p className="text-center text-sm text-stone-600 py-12">Your shopping bag is empty.</p>
          ) : (
            cart.map((item) => (
              <div
                key={item.cartKey}
                className="flex items-center gap-3 bg-white p-2.5 rounded-xl border border-stone-200"
              >
                <img src={item.img} alt={item.alt || item.title} className="w-14 h-14 rounded-lg object-cover" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs sm:text-sm font-bold text-inkDark truncate">{item.title}</p>
                  <p className="text-[11px] text-stone-600">
                    Size: <span className="font-extrabold text-inkDark">{item.size}</span> • {formatPrice(item.price)}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <button
                      onClick={() => onUpdateQty(item.cartKey, -1)}
                      aria-label={`Decrease quantity of ${item.title}`}
                      className="w-6 h-6 rounded bg-stone-100 border border-stone-300 text-inkDark text-xs font-extrabold"
                    >
                      -
                    </button>
                    <span className="text-xs font-extrabold">{item.qty}</span>
                    <button
                      onClick={() => onUpdateQty(item.cartKey, 1)}
                      aria-label={`Increase quantity of ${item.title}`}
                      className="w-6 h-6 rounded bg-stone-100 border border-stone-300 text-inkDark text-xs font-extrabold"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="pt-3 border-t-2 border-stone-200 space-y-2.5">
          <div className="flex gap-2">
            <input
              type="text"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              aria-label="Coupon code"
              placeholder="Coupon code (try CLOUD15)"
              className="flex-1 px-3 py-2 rounded-lg bg-white border-2 border-stone-200 text-xs focus:outline-none focus:border-coralBrand"
            />
            <button
              onClick={handleApplyPromo}
              className="px-4 py-2 rounded-lg bg-tealAccent text-white text-xs font-extrabold hover:bg-teal-900 transition"
            >
              Apply
            </button>
          </div>
          <div className="flex justify-between text-sm font-extrabold text-inkDark">
            <span>Total (COD / UPI)</span>
            <span className="text-base text-coralBrand">{formatPrice(finalTotal)}</span>
          </div>
          <button
            onClick={() => {
              onNotify("Order confirmed! Thank you for shopping with KiddoCloud.");
              onClose();
            }}
            className="w-full py-3 rounded-xl bg-coralBrand hover:bg-coralDark text-white font-display font-bold text-sm border-2 border-inkDark shadow-[3px_3px_0px_#1C1917] transition"
          >
            Place Order (COD / Online) →
          </button>
        </div>
      </div>
    </div>
  );
}