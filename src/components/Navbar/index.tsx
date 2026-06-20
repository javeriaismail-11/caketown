import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingBag, Heart, Menu, X, Cake, Search } from 'lucide-react';
import { useCartStore } from '../../features/cart/store';
import { useWishlistStore } from '../../features/wishlist/store';
import { useUIStore } from '../../features/ui/store';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const location = useLocation();
  const navigate = useNavigate();

  const cartCount = useCartStore((state) => state.getItemsCount());
  const wishlistCount = useWishlistStore((state) => state.items.length);
  
  const { setCartOpen, setWishlistOpen, searchQuery, setSearchQuery } = useUIStore();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/products' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    if (location.pathname !== '/products') {
      navigate('/products');
    }
  };

  return (
    <>
      {/* Top Banner Alert */}
      <div className="bg-chocolate text-cream py-2 px-4 text-xs md:text-sm font-medium tracking-wide text-center uppercase z-50">
        ✨ Free delivery on orders over $40! Use code <span className="text-gold font-bold">GOLDENCAKE</span> for 15% off ✨
      </div>

      {/* Sticky Main Navigation */}
      <header
        className={`sticky top-0 w-full z-40 transition-all duration-300 ${
          isScrolled
            ? 'glass-panel py-3 luxury-shadow'
            : 'bg-[#FFF8F0]/90 border-b border-chocolate/5 py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="w-10 h-10 rounded-full bg-soft-pink flex items-center justify-center text-chocolate group-hover:bg-gold group-hover:text-cream transition-all duration-300">
                <Cake className="w-5 h-5" />
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight text-chocolate">
                Cake<span className="text-gold group-hover:text-chocolate transition-colors duration-300">Town</span>
              </span>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`relative py-1 font-medium tracking-wide transition-colors duration-200 text-sm lg:text-base ${
                      isActive ? 'text-gold' : 'text-chocolate/80 hover:text-chocolate'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gold rounded-full" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Controls Bar */}
            <div className="flex items-center space-x-4 flex-1 md:flex-none justify-end">
              
              {/* Search Box */}
              <div className="relative max-w-xs w-full hidden sm:block">
                <input
                  type="text"
                  placeholder="Search desserts..."
                  value={searchQuery}
                  onChange={handleSearchChange}
                  className="w-full pl-9 pr-4 py-1.5 rounded-full border border-chocolate/10 bg-cream-dark/20 text-chocolate placeholder-chocolate/50 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold text-sm transition-all duration-300"
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-chocolate/40" />
              </div>

              {/* Wishlist Icon */}
              <button
                onClick={() => setWishlistOpen(true)}
                className="relative p-2 text-chocolate hover:text-gold transition-colors duration-200 rounded-full hover:bg-cream-dark/20"
                aria-label="Wishlist"
              >
                <Heart className="w-6 h-6" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-gold text-cream text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-cream animate-pulse">
                    {wishlistCount}
                  </span>
                )}
              </button>

              {/* Cart Icon */}
              <button
                onClick={() => setCartOpen(true)}
                className="relative p-2 text-chocolate hover:text-gold transition-colors duration-200 rounded-full hover:bg-cream-dark/20"
                aria-label="Cart"
              >
                <ShoppingBag className="w-6 h-6" />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-chocolate text-cream text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-cream">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Mobile Menu Icon */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 text-chocolate hover:text-gold transition-colors duration-200 rounded-full hover:bg-cream-dark/20"
                aria-label="Menu"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>

            </div>

          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-[#FFF8F0] border-b border-chocolate/5 px-4 pt-4 pb-6 space-y-4 luxury-shadow">
            {/* Search Input for Mobile */}
            <div className="relative w-full sm:hidden">
              <input
                type="text"
                placeholder="Search desserts..."
                value={searchQuery}
                onChange={handleSearchChange}
                className="w-full pl-9 pr-4 py-2 rounded-full border border-chocolate/10 bg-cream-dark/25 text-chocolate placeholder-chocolate/50 focus:outline-none focus:border-gold"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-chocolate/40" />
            </div>

            <nav className="flex flex-col space-y-3">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`px-3 py-2 rounded-lg text-base font-medium transition-colors duration-200 ${
                      isActive
                        ? 'bg-soft-pink text-chocolate font-semibold'
                        : 'text-chocolate/80 hover:bg-cream-dark/10 hover:text-chocolate'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
