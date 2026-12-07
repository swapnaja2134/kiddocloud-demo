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
      onNotify("🎉 15% CLOUD15 discount applied!");
    } else {
      onNotify("Try code CLOUD15 for 15% off");
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/45 backdrop-blur-sm flex justify-end">
      <div className="w-full max-w-md bg-gradient-to-b from-mintMist via-white to-wispLavender h-full shadow-2xl flex flex-col justify-between p-5">
        <div>
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <h3 className="font-editorial text-xl font-bold text-slateDeep">Your Shopping Bag</h3>
            <button
              onClick={onClose}
              aria-label="Close shopping bag"
              className="w-8 h-8 rounded-full bg-white border border-slate-200 text-slateDeep flex items-center justify-center"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-3 p-3 rounded-xl bg-sky-100/80 border border-sky-200">
            <p className="text-xs font-semibold text-sky-950 mb-1.5">
              {subtotal >= freeShippingTarget
                ? "🎉 You unlocked FREE Express Delivery!"
                : `Add ${formatPrice(freeShippingTarget - subtotal)} more for FREE Express Delivery`}
            </p>
            <div className="w-full h-1.5 rounded-full bg-white overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-cobaltPop transition-all duration-300"
                style={{ width: `${shippingPct}%` }}
              />
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto py-3 space-y-2.5">
          {cart.length === 0 ? (
            <p className="text-center text-sm text-slate-600 py-12">Your shopping bag is empty.</p>
          ) : (
            cart.map((item) => (
              <div
                key={item.cartKey}
                className="flex items-center gap-3 bg-white/95 p-2.5 rounded-xl border border-sky-100 shadow-sm"
              >
                <img src={item.img} alt={item.alt || item.title} className="w-14 h-14 rounded-lg object-cover" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs sm:text-sm font-bold text-slateDeep truncate">{item.title}</p>
                  <p className="text-[11px] text-slate-600">
                    Size: <span className="font-bold text-slateDeep">{item.size}</span> • {formatPrice(item.price)}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <button
                      onClick={() => onUpdateQty(item.cartKey, -1)}
                      aria-label={`Decrease quantity of ${item.title}`}
                      className="w-5 h-5 rounded-full bg-sky-100 text-slateDeep text-xs font-bold"
                    >
                      -
                    </button>
                    <span className="text-xs font-bold">{item.qty}</span>
                    <button
                      onClick={() => onUpdateQty(item.cartKey, 1)}
                      aria-label={`Increase quantity of ${item.title}`}
                      className="w-5 h-5 rounded-full bg-sky-100 text-slateDeep text-xs font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="pt-3 border-t border-slate-200 space-y-2.5">
          <div className="flex gap-2">
            <input
              type="text"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              aria-label="Coupon code"
              placeholder="Coupon code (try CLOUD15)"
              className="flex-1 px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs focus:outline-none focus:border-cobaltPop"
            />
            <button
              onClick={handleApplyPromo}
              className="px-4 py-2 rounded-xl bg-violetPop text-white text-xs font-bold hover:bg-violet-700 transition"
            >
              Apply
            </button>
          </div>
          <div className="flex justify-between text-sm font-bold text-slateDeep">
            <span>Total Amount</span>
            <span className="text-base text-cobaltPop">{formatPrice(finalTotal)}</span>
          </div>
          <button
            onClick={() => {
              onNotify("✨ Order placed! Thank you for shopping with KiddoCloud.");
              onClose();
            }}
            className="w-full py-3 rounded-full bg-gradient-to-r from-cobaltPop to-violetPop hover:opacity-95 text-white font-bold text-xs sm:text-sm shadow transition"
          >
            Proceed to Checkout →
          </button>
        </div>
      </div>
    </div>
  );
}