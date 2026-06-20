import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useUIStore } from '../../features/ui/store';
import { productService } from '../../services/productService';
import type { Product } from '../../types';
import ProductGrid from '../../components/ProductGrid';
import { Search, SlidersHorizontal } from 'lucide-react';

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('featured');
  const [searchParams, setSearchParams] = useSearchParams();

  // Search query from the UI store (synced with Navbar)
  const { searchQuery, setSearchQuery } = useUIStore();

  // Current category filter from search parameters (URL)
  const currentCategory = searchParams.get('category') || 'All';

  // Available categories for filter tabs
  const filterCategories = [
    'All',
    'Bento Cakes',
    'Brownies',
    'Glass Cakes',
    'Cupcakes',
    'Donuts',
    'Cookies',
    'Cold Coffees',
    'Signature Drinks',
  ];

  // Fetch products on mount
  useEffect(() => {
    const fetchAllProducts = async () => {
      setLoading(true);
      try {
        const data = await productService.getProducts();
        setProducts(data);
      } catch (err) {
        console.error('Error fetching products:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAllProducts();
  }, []);

  // Update URL search parameters when category changes
  const handleCategoryChange = (category: string) => {
    if (category === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', category);
    }
    setSearchParams(searchParams);
  };

  // Filter and sort items dynamically
  const processedProducts = useMemo(() => {
    let result = [...products];

    // 1. Filter by category
    if (currentCategory !== 'All') {
      result = result.filter(
        (p) => p.category.toLowerCase() === currentCategory.toLowerCase()
      );
    }

    // 2. Filter by search keyword
    if (searchQuery.trim()) {
      const keyword = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(keyword) ||
          p.description.toLowerCase().includes(keyword) ||
          p.category.toLowerCase().includes(keyword)
      );
    }

    // 3. Sort items
    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [products, currentCategory, searchQuery, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Page Header */}
      <div className="text-center space-y-2">
        <h1 className="font-serif text-4xl font-extrabold text-chocolate">The Sweet Menu</h1>
        <p className="text-sm text-chocolate-light font-light max-w-md mx-auto">
          Explore our collection of gourmet bento cakes, fresh cookies, and iced coffees. Crafted with love.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between border-b border-chocolate/5 pb-6">
        
        {/* Category Tabs Scroll Wrapper */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-none -mx-4 px-4 lg:mx-0 lg:px-0">
          {filterCategories.map((cat) => {
            const isActive = currentCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide shrink-0 transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-chocolate text-cream shadow-sm'
                    : 'bg-cream-dark/10 text-chocolate/75 hover:bg-cream-dark/25 border border-chocolate/5'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Search & Sort Panel */}
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search Box (Secondary indicator) */}
          <div className="relative flex-1 sm:max-w-xs">
            <input
              type="text"
              placeholder="Search sweets..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-full border border-chocolate/10 bg-[#FFF8F0] text-chocolate placeholder-chocolate/45 focus:outline-none focus:border-gold text-sm"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-chocolate/40" />
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center space-x-2 bg-cream-dark/15 border border-chocolate/5 px-4 py-2 rounded-full shrink-0">
            <SlidersHorizontal className="w-4 h-4 text-chocolate/60" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-xs font-semibold text-chocolate/85 bg-transparent border-none focus:outline-none cursor-pointer"
            >
              <option value="featured">Featured (Default)</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

      </div>

      {/* Grid of Results */}
      <ProductGrid products={processedProducts} isLoading={loading} skeletonCount={8} />
    </div>
  );
}
