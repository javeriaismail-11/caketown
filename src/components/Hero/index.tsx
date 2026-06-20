import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Award, Flame, HeartHandshake } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#FFF8F0] via-[#FFF8F0] to-[#FFF0F2] py-12 md:py-24">
      {/* Soft background accents */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 rounded-full bg-soft-pink/30 blur-3xl" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-96 h-96 rounded-full bg-gold/10 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Block */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 bg-gold/10 border border-gold/25 px-3 py-1 rounded-full text-gold-dark text-xs font-semibold tracking-wider uppercase"
            >
              <Award className="w-4.5 h-4.5" />
              <span>Voted Best Patisserie in CakeTown</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold text-chocolate tracking-tight leading-[1.1]"
            >
              Freshly Baked <br />
              <span className="text-gold-dark relative">
                Happiness
                <span className="absolute bottom-1 left-0 w-full h-[6px] bg-soft-pink -z-10 rounded-full" />
              </span> <br className="hidden sm:inline" />
              Delivered Daily
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-chocolate-light leading-relaxed max-w-xl mx-auto lg:mx-0 font-light"
            >
              Indulge in our collection of luxury cakes, rich brownies, and handcrafted pastries. Baked fresh every morning using premium organic ingredients.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2"
            >
              <Link
                to="/products"
                className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-chocolate hover:bg-gold text-cream font-semibold px-8 py-3.5 rounded-full transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer"
              >
                <span>Order Now</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
              <Link
                to="/products"
                className="w-full sm:w-auto flex items-center justify-center border-2 border-chocolate/20 hover:border-chocolate text-chocolate font-semibold px-8 py-3.5 rounded-full transition-all duration-300 cursor-pointer"
              >
                <span>Explore Menu</span>
              </Link>
            </motion.div>

            {/* Value Highlights */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="grid grid-cols-3 gap-4 pt-8 border-t border-chocolate/5 text-center lg:text-left"
            >
              <div className="space-y-1">
                <div className="flex items-center justify-center lg:justify-start space-x-1.5 text-gold-dark">
                  <Flame className="w-4 h-4 shrink-0" />
                  <span className="text-xs font-bold uppercase tracking-wider">Fresh Daily</span>
                </div>
                <p className="text-[11px] text-chocolate-light font-light">Baked at 4:00 AM</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center justify-center lg:justify-start space-x-1.5 text-gold-dark">
                  <HeartHandshake className="w-4 h-4 shrink-0" />
                  <span className="text-xs font-bold uppercase tracking-wider">Premium Only</span>
                </div>
                <p className="text-[11px] text-chocolate-light font-light">100% Organic Butter</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center justify-center lg:justify-start space-x-1.5 text-gold-dark">
                  <ChevronRight className="w-4 h-4 shrink-0" />
                  <span className="text-xs font-bold uppercase tracking-wider">Fast Delivery</span>
                </div>
                <p className="text-[11px] text-chocolate-light font-light">Within 2 Hours</p>
              </div>
            </motion.div>
          </div>

          {/* Right Image Block */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="lg:col-span-6 relative flex justify-center"
          >
            {/* Visual Frames */}
            <div className="relative w-full max-w-lg aspect-square">
              {/* Back decoration pink plate */}
              <div className="absolute inset-4 rounded-3xl bg-soft-pink rotate-3 border-2 border-gold/15" />
              
              {/* Main Image */}
              <div className="absolute inset-0 rounded-3xl overflow-hidden shadow-xl border border-chocolate/10 bg-cream">
                <img
                  src="/hero_banner.png"
                  alt="Luxury Baked Bento Cakes and Brownies"
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Overlay floating badge */}
              <div className="absolute bottom-6 -left-6 bg-[#FFF8F0]/95 border border-gold/30 rounded-2xl p-4 shadow-lg hidden sm:flex items-center space-x-3 max-w-[200px] backdrop-blur-sm">
                <div className="w-10 h-10 rounded-full bg-soft-pink flex items-center justify-center text-chocolate-dark font-bold text-lg">
                  %
                </div>
                <div>
                  <span className="block text-xs font-bold text-chocolate">New User Offer</span>
                  <span className="text-[10px] text-gold-dark font-semibold">10% OFF code: SWEETTREAT</span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
