import { Heart, ShoppingCart, Star } from 'lucide-react';
import type { Product } from '../../types';
import { useCartStore } from '../../features/cart/store';
import { useWishlistStore } from '../../features/wishlist/store';
import { useNotificationStore } from '../../features/notifications/store';
import { useUIStore } from '../../features/ui/store';
import { motion } from 'framer-motion';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCartStore();
  const { toggleWishlist, isInWishlist } = useWishlistStore();
  const { addToast } = useNotificationStore();
  const { setCartOpen } = useUIStore();

  const isWishlisted = isInWishlist(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, 1);
    addToast(`Added ${product.name} to your cart!`, 'success');
    setCartOpen(true); // Open the cart drawer for great UX
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
    addToast(
      isWishlisted
        ? `Removed ${product.name} from your wishlist.`
        : `Saved ${product.name} to your wishlist!`,
      isWishlisted ? 'info' : 'success'
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="group relative bg-[#FFF8F0] border border-chocolate/5 rounded-2xl luxury-shadow-sm hover:luxury-shadow hover:border-gold/30 transition-all duration-300 flex flex-col h-full overflow-hidden"
    >
      {/* Product Image Frame */}
      <div className="relative aspect-[4/3] w-full bg-cream-dark/10 overflow-hidden card-zoom">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
        />

        {/* Best Seller Badge */}
        {product.isBestSeller && (
          <span className="absolute top-4 left-4 bg-gold text-cream text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-full shadow-sm">
            Best Seller
          </span>
        )}

        {/* Wishlist Button Overlay */}
        <button
          onClick={handleToggleWishlist}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-cream/90 hover:bg-cream border border-chocolate/5 flex items-center justify-center text-chocolate hover:text-rose-600 transition-all duration-200 shadow-sm focus:outline-none cursor-pointer"
          aria-label="Add to Wishlist"
        >
          <Heart
            className={`w-5 h-5 transition-transform duration-300 ${
              isWishlisted ? 'fill-rose-600 text-rose-600 scale-110' : 'text-chocolate/60'
            }`}
          />
        </button>
      </div>

      {/* Product Info */}
      <div className="p-5 flex flex-col flex-1">
        {/* Category Label */}
        <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-dark mb-1">
          {product.category}
        </span>

        {/* Title */}
        <h3 className="font-serif text-lg font-bold text-chocolate group-hover:text-gold-dark transition-colors duration-200 line-clamp-1 mb-1.5">
          {product.name}
        </h3>

        {/* Stars */}
        <div className="flex items-center space-x-1 mb-3">
          <div className="flex text-gold">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3.5 h-3.5 ${
                  i < Math.floor(product.rating) ? 'fill-gold' : 'text-chocolate/10'
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-chocolate/55 font-medium">{product.rating}</span>
        </div>

        {/* Description */}
        <p className="text-xs text-chocolate/70 leading-relaxed font-light line-clamp-2 mb-4">
          {product.description}
        </p>

        {/* Pricing & Cart Action */}
        <div className="mt-auto pt-3 border-t border-chocolate/5 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] text-chocolate/40 uppercase tracking-wider font-medium">Price</span>
            <span className="text-base font-bold text-chocolate">${product.price.toFixed(2)}</span>
          </div>

          <button
            onClick={handleAddToCart}
            className="flex items-center space-x-1.5 bg-chocolate hover:bg-gold text-cream text-xs font-semibold px-4 py-2.5 rounded-full transition-all duration-300 shadow-sm hover:shadow cursor-pointer"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
