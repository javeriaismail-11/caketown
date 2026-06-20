import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, Star, Mail, ArrowRight, Instagram } from 'lucide-react';
import Hero from '../../components/Hero';
import ProductGrid from '../../components/ProductGrid';
import { productService } from '../../services/productService';
import { CATEGORIES, REVIEWS } from '../../constants/mockData';
import type { Product } from '../../types';
import { useNotificationStore } from '../../features/notifications/store';
import { motion } from 'framer-motion';

export default function Home() {
  const navigate = useNavigate();
  const { addToast } = useNotificationStore();
  const [bestSellers, setBestSellers] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBestSellers = async () => {
      try {
        const data = await productService.getBestSellers();
        setBestSellers(data.slice(0, 4)); // Show top 4
      } catch (err) {
        console.error('Error loading best sellers:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchBestSellers();
  }, []);

  const handleNewsletterSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = formData.get('email') as string;
    
    if (!email) return;
    
    addToast(`Thank you for subscribing! Check your inbox at ${email} for sweet deals.`, 'success');
    e.currentTarget.reset();
  };

  const handleCategoryClick = (categoryName: string) => {
    navigate(`/products?category=${encodeURIComponent(categoryName)}`);
  };

  // Mock Instagram Photos from Unsplash
  const instagramPhotos = [
    'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&q=80&w=400',
  ];

  return (
    <div className="space-y-20 pb-16">
      {/* Hero Banner Section */}
      <Hero />

      {/* Featured Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-dark">Baker Collections</span>
          <h2 className="font-serif text-3xl md:text-4xl font-extrabold text-chocolate">Browse by Category</h2>
          <p className="text-sm text-chocolate-light font-light max-w-lg mx-auto">
            Discover our fresh selection of treats, custom-baked and designed for any occasion.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {CATEGORIES.map((cat, index) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              onClick={() => handleCategoryClick(cat.name)}
              className="group cursor-pointer bg-[#FFF8F0] border border-chocolate/5 rounded-2xl overflow-hidden luxury-shadow-sm hover:luxury-shadow hover:border-gold/30 transition-all duration-300"
            >
              {/* Category Image */}
              <div className="aspect-[4/3] w-full overflow-hidden bg-cream-dark/15 relative">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                <div className="absolute inset-0 bg-chocolate-dark/10 group-hover:bg-chocolate-dark/0 transition-colors duration-300" />
              </div>

              {/* Title info */}
              <div className="p-4 flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-base font-bold text-chocolate group-hover:text-gold-dark transition-colors">
                    {cat.name}
                  </h3>
                  <span className="text-[10px] text-chocolate/50 font-light">Explore Menu</span>
                </div>
                <div className="w-8 h-8 rounded-full bg-cream-dark/20 group-hover:bg-gold text-chocolate group-hover:text-cream flex items-center justify-center transition-all duration-300">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Best Sellers Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-t border-chocolate/5">
        <div className="flex flex-col sm:flex-row items-center justify-between mb-10 gap-4">
          <div className="text-center sm:text-left space-y-1">
            <span className="text-xs font-bold uppercase tracking-widest text-gold-dark">Client Favorites</span>
            <h2 className="font-serif text-3xl font-extrabold text-chocolate">Signature Best Sellers</h2>
          </div>
          <button
            onClick={() => navigate('/products')}
            className="flex items-center space-x-1.5 text-chocolate hover:text-gold-dark font-semibold text-sm transition-colors duration-200"
          >
            <span>View Full Menu</span>
            <ChevronRight className="w-4.5 h-4.5" />
          </button>
        </div>

        <ProductGrid products={bestSellers} isLoading={loading} skeletonCount={4} />
      </section>

      {/* Testimonials / Customer Reviews */}
      <section className="bg-gradient-to-br from-[#FFF0F2] via-[#FFF8F0] to-[#FFF8F0] py-16 border-y border-chocolate/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-gold-dark">Testimonials</span>
            <h2 className="font-serif text-3xl font-extrabold text-chocolate">Loved by CakeTown</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEWS.map((rev) => (
              <motion.div
                key={rev.id}
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-[#FFF8F0] border border-chocolate/5 rounded-2xl p-6 luxury-shadow-sm flex flex-col justify-between"
              >
                {/* Rating stars */}
                <div className="flex text-gold mb-4">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                </div>

                {/* Comment */}
                <p className="text-sm text-chocolate/80 leading-relaxed font-light italic mb-6">
                  "{rev.comment}"
                </p>

                {/* Reviewer Details */}
                <div className="flex items-center space-x-3.5 border-t border-chocolate/5 pt-4 mt-auto">
                  <img
                    src={rev.avatar}
                    alt={rev.userName}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-serif text-sm font-bold text-chocolate">{rev.userName}</h4>
                    <span className="text-[10px] text-chocolate/40 font-medium">{rev.date}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Mockup Gallery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-dark">Social Media</span>
          <h2 className="font-serif text-3xl font-extrabold text-chocolate">@CakeTownBakery</h2>
          <p className="text-sm text-chocolate-light font-light">
            Share your sweet moments with us on Instagram using our hashtag <span className="font-semibold text-gold-dark">#CakeTownMoments</span>
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {instagramPhotos.map((photo, i) => (
            <div
              key={i}
              className="relative aspect-square rounded-xl overflow-hidden bg-cream-dark/20 group cursor-pointer"
            >
              <img src={photo} alt="Instagram Post" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-chocolate-dark/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-cream">
                <Instagram className="w-7 h-7" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Premium Newsletter Box */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-chocolate text-cream rounded-3xl p-8 md:p-12 overflow-hidden shadow-xl text-center">
          {/* Visual Accents */}
          <div className="absolute -top-12 -left-12 w-40 h-40 rounded-full bg-gold/10 blur-xl" />
          <div className="absolute -bottom-12 -right-12 w-40 h-40 rounded-full bg-gold/10 blur-xl" />
          
          <div className="max-w-xl mx-auto space-y-6 relative z-10">
            <div className="w-12 h-12 rounded-full bg-gold/20 text-gold flex items-center justify-center mx-auto">
              <Mail className="w-6 h-6" />
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-tight">Join the CakeTown Club</h2>
            <p className="text-sm text-cream/70 font-light leading-relaxed">
              Subscribe to receive updates on seasonal flavors, exclusive recipes, and 10% off your first online order.
            </p>
            <form onSubmit={handleNewsletterSubscribe} className="flex flex-col sm:flex-row gap-3 pt-2">
              <input
                type="email"
                name="email"
                required
                placeholder="Enter your email address"
                className="flex-1 px-5 py-3 rounded-full border border-cream/15 bg-cream/10 text-cream placeholder-cream/45 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold text-sm"
              />
              <button
                type="submit"
                className="bg-gold hover:bg-gold-dark text-chocolate-dark font-bold px-6 py-3 rounded-full text-sm transition-all duration-300 shadow hover:shadow-md cursor-pointer shrink-0"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
