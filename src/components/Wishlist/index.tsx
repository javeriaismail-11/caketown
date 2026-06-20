import { useEffect, useRef } from 'react';
import { X, Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { useWishlistStore } from '../../features/wishlist/store';
import { useCartStore } from '../../features/cart/store';
import { useUIStore } from '../../features/ui/store';
import { useNotificationStore } from '../../features/notifications/store';
import { motion, AnimatePresence } from 'framer-motion';

export default function WishlistDrawer() {
  const drawerRef = useRef<HTMLDivElement>(null);
  
  const { isWishlistOpen, setWishlistOpen, setCartOpen } = useUIStore();
  const { items, toggleWishlist } = useWishlistStore();
  const { addItem } = useCartStore();
  const { addToast } = useNotificationStore();

  const handleMoveToCart = (product: any) => {
    addItem(product, 1);
    toggleWishlist(product); // Remove from wishlist after moving to cart
    addToast(`Moved ${product.name} to your shopping bag!`, 'success');
    setWishlistOpen(false);
    setCartOpen(true); // Open cart drawer immediately
  };

  // Close drawer on escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setWishlistOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setWishlistOpen]);

  return (
    <AnimatePresence>
      {isWishlistOpen && (
        <>
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={() => setWishlistOpen(false)}
            className="fixed inset-0 bg-chocolate-dark z-50 pointer-events-auto"
          />

          {/* Wishlist Drawer Panel */}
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
                <Heart className="w-5 h-5 text-gold-dark fill-gold-dark" />
                <h2 className="font-serif text-xl font-bold text-chocolate">My Wishlist</h2>
                <span className="bg-soft-pink text-chocolate text-xs font-semibold px-2 py-0.5 rounded-full">
                  {items.length}
                </span>
              </div>
              <button
                onClick={() => setWishlistOpen(false)}
                className="text-chocolate/60 hover:text-chocolate p-1.5 rounded-full hover:bg-cream-dark/20 transition-all cursor-pointer"
                aria-label="Close wishlist"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Wishlist Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-cream-dark/20 flex items-center justify-center text-chocolate/30">
                    <Heart className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-chocolate">Your wishlist is empty</h3>
                    <p className="text-xs text-chocolate/50 max-w-xs mx-auto mt-1 leading-relaxed">
                      Tap the heart icon on any cake or cookie card to save your favorites for later!
                    </p>
                  </div>
                  <button
                    onClick={() => setWishlistOpen(false)}
                    className="bg-chocolate hover:bg-gold text-cream text-xs font-semibold px-5 py-2.5 rounded-full transition-all duration-300 shadow-sm cursor-pointer"
                  >
                    Explore Menu
                  </button>
                </div>
              ) : (
                items.map((product) => (
                  <motion.div
                    layout
                    key={product.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center space-x-4 pb-4 border-b border-chocolate/5"
                  >
                    {/* Thumbnail */}
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-16 h-16 rounded-xl object-cover shrink-0 bg-cream-dark/10"
                    />

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-serif text-sm font-bold text-chocolate truncate">
                        {product.name}
                      </h4>
                      <p className="text-[10px] text-gold-dark font-medium uppercase tracking-wider mb-1">
                        {product.category}
                      </p>
                      <span className="text-sm font-bold text-chocolate/85">
                        ${product.price.toFixed(2)}
                      </span>
                    </div>

                    {/* Quick Add Button */}
                    <button
                      onClick={() => handleMoveToCart(product)}
                      className="bg-chocolate hover:bg-gold text-cream p-2 rounded-full transition-colors cursor-pointer"
                      title="Move to Bag"
                    >
                      <ShoppingCart className="w-4 h-4" />
                    </button>

                    {/* Delete Item Button */}
                    <button
                      onClick={() => {
                        toggleWishlist(product);
                        addToast(`Removed ${product.name} from wishlist.`, 'info');
                      }}
                      className="text-chocolate/30 hover:text-rose-600 p-1.5 rounded-lg hover:bg-rose-50 transition-colors cursor-pointer"
                      aria-label="Remove wishlist item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </motion.div>
                ))
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
