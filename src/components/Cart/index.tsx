import { useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCartStore } from '../../features/cart/store';
import { useUIStore } from '../../features/ui/store';
import { useNotificationStore } from '../../features/notifications/store';
import { motion, AnimatePresence } from 'framer-motion';

export default function CartDrawer() {
  const navigate = useNavigate();
  const drawerRef = useRef<HTMLDivElement>(null);
  
  const { isCartOpen, setCartOpen } = useUIStore();
  const { addToast } = useNotificationStore();
  
  const {
    items,
    coupon,
    couponError,
    removeItem,
    updateQuantity,
    applyCoupon,
    removeCoupon,
    getSubtotal,
    getDiscountAmount,
    getTotal,
  } = useCartStore();

  const handleCouponSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const code = formData.get('couponCode') as string;
    
    if (!code) return;
    
    const success = applyCoupon(code);
    if (success) {
      addToast(`Coupon "${code.toUpperCase()}" applied successfully!`, 'success');
      e.currentTarget.reset();
    } else {
      addToast(`Could not apply coupon: ${useCartStore.getState().couponError || 'Invalid code.'}`, 'error');
    }
  };

  const handleCheckoutClick = () => {
    setCartOpen(false);
    navigate('/checkout');
  };

  // Close drawer on escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCartOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setCartOpen]);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-chocolate-dark z-50 pointer-events-auto"
          />

          {/* Cart Drawer Panel */}
          <motion.div
            ref={drawerRef}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 max-w-md w-full bg-[#FFF8F0] shadow-2xl z-50 flex flex-col h-full overflow-hidden"
          >
            {/* Header */}
            <div className="p-6 border-b border-chocolate/5 flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <ShoppingBag className="w-5 h-5 text-gold-dark" />
                <h2 className="font-serif text-xl font-bold text-chocolate">Shopping Bag</h2>
                <span className="bg-soft-pink text-chocolate text-xs font-semibold px-2 py-0.5 rounded-full">
                  {items.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="text-chocolate/60 hover:text-chocolate p-1.5 rounded-full hover:bg-cream-dark/20 transition-all cursor-pointer"
                aria-label="Close cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-cream-dark/20 flex items-center justify-center text-chocolate/30">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-chocolate">Your bag is empty</h3>
                    <p className="text-xs text-chocolate/50 max-w-xs mx-auto mt-1 leading-relaxed">
                      Treat yourself to freshly baked croissants, decadent fudge brownies, or bento cakes!
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setCartOpen(false);
                      navigate('/products');
                    }}
                    className="bg-chocolate hover:bg-gold text-cream text-xs font-semibold px-5 py-2.5 rounded-full transition-all duration-300 shadow-sm cursor-pointer"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <motion.div
                    layout
                    key={item.product.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center space-x-4 pb-4 border-b border-chocolate/5"
                  >
                    {/* Thumbnail */}
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-16 h-16 rounded-xl object-cover shrink-0 bg-cream-dark/10"
                    />

                    {/* Meta & Actions */}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-serif text-sm font-bold text-chocolate truncate">
                        {item.product.name}
                      </h4>
                      <p className="text-[10px] text-gold-dark font-medium uppercase tracking-wider mb-1">
                        {item.product.category}
                      </p>
                      <span className="text-sm font-semibold text-chocolate/85">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>

                    {/* Quantity Selector */}
                    <div className="flex items-center border border-chocolate/10 rounded-full bg-cream-dark/10 px-1">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="p-1 hover:text-gold transition-colors text-chocolate/60 cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-2 text-xs font-semibold text-chocolate select-none min-w-[20px] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="p-1 hover:text-gold transition-colors text-chocolate/60 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Remove Trash */}
                    <button
                      onClick={() => {
                        removeItem(item.product.id);
                        addToast(`Removed ${item.product.name} from cart.`, 'info');
                      }}
                      className="text-chocolate/40 hover:text-rose-600 p-1.5 rounded-lg hover:bg-rose-50 transition-colors cursor-pointer"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </motion.div>
                ))
              )}
            </div>

            {/* Sticky Footer Summary */}
            {items.length > 0 && (
              <div className="p-6 bg-cream-dark/10 border-t border-chocolate/5 space-y-4">
                {/* Coupon input */}
                {!coupon ? (
                  <form onSubmit={handleCouponSubmit} className="flex gap-2">
                    <input
                      type="text"
                      name="couponCode"
                      placeholder="Coupon Code (e.g. SWEETTREAT)"
                      className="flex-1 text-xs px-4 py-2.5 rounded-full border border-chocolate/10 bg-[#FFF8F0] placeholder-chocolate/40 text-chocolate focus:outline-none focus:border-gold"
                    />
                    <button
                      type="submit"
                      className="bg-chocolate hover:bg-gold text-cream text-xs font-semibold px-4 py-2.5 rounded-full transition-all duration-300 cursor-pointer"
                    >
                      Apply
                    </button>
                  </form>
                ) : (
                  <div className="flex items-center justify-between bg-gold/10 border border-gold/30 rounded-xl px-4 py-2 text-xs">
                    <span className="text-chocolate/85 font-medium">
                      Coupon <span className="font-bold text-gold-dark">{coupon.code}</span> applied!
                    </span>
                    <button
                      onClick={removeCoupon}
                      className="text-chocolate/60 hover:text-rose-600 font-semibold uppercase tracking-wider text-[10px]"
                    >
                      Remove
                    </button>
                  </div>
                )}
                {couponError && <p className="text-[10px] text-rose-600 font-semibold px-2">{couponError}</p>}

                {/* Calculations */}
                <div className="space-y-2 text-sm text-chocolate/80">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-semibold text-chocolate">${getSubtotal().toFixed(2)}</span>
                  </div>
                  {coupon && (
                    <div className="flex justify-between text-emerald-700">
                      <span>Discount</span>
                      <span className="font-semibold">-${getDiscountAmount().toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-base font-bold text-chocolate pt-2 border-t border-chocolate/5">
                    <span>Total</span>
                    <span className="text-lg text-gold-dark">${getTotal().toFixed(2)}</span>
                  </div>
                </div>

                {/* Checkout CTA */}
                <button
                  onClick={handleCheckoutClick}
                  className="w-full bg-chocolate hover:bg-gold text-cream font-semibold py-3 rounded-full text-center tracking-wide shadow transition-all duration-300 hover:shadow-md cursor-pointer"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
