import type { Product } from '../../types';
import ProductCard from '../ProductCard';

interface ProductGridProps {
  products: Product[];
  isLoading?: boolean;
  skeletonCount?: number;
}

export default function ProductGrid({
  products,
  isLoading = false,
  skeletonCount = 8,
}: ProductGridProps) {
  
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {[...Array(skeletonCount)].map((_, i) => (
          <ProductSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-16 px-4 bg-[#FFF8F0] border border-chocolate/5 rounded-2xl luxury-shadow-sm max-w-xl mx-auto my-8">
        <h3 className="font-serif text-xl font-bold text-chocolate mb-2">No Treats Found</h3>
        <p className="text-sm text-chocolate/65 leading-relaxed font-light">
          We couldn't find any cakes or pastries matching your current filters or search terms. Try modifying your keywords or choosing another category!
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

/**
 * Skeleton Loader Component
 */
function ProductSkeleton() {
  return (
    <div className="bg-[#FFF8F0] border border-chocolate/5 rounded-2xl overflow-hidden luxury-shadow-sm flex flex-col h-full animate-pulse">
      {/* Image Skeleton */}
      <div className="aspect-[4/3] w-full bg-cream-dark/30" />
      
      {/* Details Skeleton */}
      <div className="p-5 flex flex-col flex-1 space-y-3">
        {/* Category */}
        <div className="h-3 w-1/4 bg-cream-dark/30 rounded-md" />
        
        {/* Title */}
        <div className="h-5 w-3/4 bg-cream-dark/45 rounded-md" />
        
        {/* Stars */}
        <div className="flex space-x-1">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-3.5 w-3.5 bg-cream-dark/30 rounded-full" />
          ))}
        </div>
        
        {/* Description lines */}
        <div className="space-y-1.5 pt-1">
          <div className="h-2.5 w-full bg-cream-dark/25 rounded-sm" />
          <div className="h-2.5 w-5/6 bg-cream-dark/25 rounded-sm" />
        </div>
        
        {/* Footer */}
        <div className="mt-auto pt-3 border-t border-chocolate/5 flex items-center justify-between">
          <div className="space-y-1">
            <div className="h-2 w-10 bg-cream-dark/20 rounded-sm" />
            <div className="h-4 w-12 bg-cream-dark/40 rounded-sm" />
          </div>
          <div className="h-9 w-16 bg-cream-dark/45 rounded-full" />
        </div>
      </div>
    </div>
  );
}
