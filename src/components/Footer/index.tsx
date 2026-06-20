import { Link } from 'react-router-dom';
import { Cake, Phone, Mail, MapPin, Clock, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-chocolate-dark text-cream border-t border-gold/10 mt-auto">
      {/* Top Footer Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Column 1: Brand Pitch */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-9 h-9 rounded-full bg-gold flex items-center justify-center text-chocolate-dark">
                <Cake className="w-5 h-5" />
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight">
                Cake<span className="text-gold">Town</span>
              </span>
            </Link>
            <p className="text-sm text-cream/70 leading-relaxed font-light">
              Crafting premium, freshly baked happiness daily. From luxurious customized cakes to delicate artisanal pastries, we bake stories worth sharing.
            </p>
            <div className="flex space-x-3 pt-2">
              <a href="#" className="w-8 h-8 rounded-full border border-gold/30 hover:border-gold bg-[#FFF8F0]/5 hover:bg-[#FFF8F0]/10 flex items-center justify-center text-gold transition-all duration-300" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full border border-gold/30 hover:border-gold bg-[#FFF8F0]/5 hover:bg-[#FFF8F0]/10 flex items-center justify-center text-gold transition-all duration-300" aria-label="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full border border-gold/30 hover:border-gold bg-[#FFF8F0]/5 hover:bg-[#FFF8F0]/10 flex items-center justify-center text-gold transition-all duration-300" aria-label="Twitter">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold tracking-wide text-gold border-b border-gold/20 pb-2 mb-4">
              Explore Menu
            </h3>
            <ul className="space-y-2 text-sm font-light text-cream/80">
              <li>
                <Link to="/products?category=Bento+Cakes" className="hover:text-gold transition-colors duration-200">
                  Bento Cakes
                </Link>
              </li>
              <li>
                <Link to="/products?category=Brownies" className="hover:text-gold transition-colors duration-200">
                  Fudgy Brownies
                </Link>
              </li>
              <li>
                <Link to="/products?category=Cupcakes" className="hover:text-gold transition-colors duration-200">
                  Gourmet Cupcakes
                </Link>
              </li>
              <li>
                <Link to="/products?category=Glass+Cakes" className="hover:text-gold transition-colors duration-200">
                  Glass Jar Cakes
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-gold transition-colors duration-200">
                  All Collections
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Shop Timings */}
          <div>
            <h3 className="font-serif text-lg font-semibold tracking-wide text-gold border-b border-gold/20 pb-2 mb-4">
              Baking Hours
            </h3>
            <ul className="space-y-3 text-sm font-light text-cream/85">
              <li className="flex items-start space-x-2.5">
                <Clock className="w-4.5 h-4.5 text-gold shrink-0 mt-0.5" />
                <div>
                  <span className="block font-medium">Monday - Friday</span>
                  <span className="text-xs text-cream/60">08:00 AM - 09:00 PM</span>
                </div>
              </li>
              <li className="flex items-start space-x-2.5">
                <Clock className="w-4.5 h-4.5 text-gold shrink-0 mt-0.5" />
                <div>
                  <span className="block font-medium">Saturday - Sunday</span>
                  <span className="text-xs text-cream/60">09:00 AM - 10:00 PM</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact info */}
          <div>
            <h3 className="font-serif text-lg font-semibold tracking-wide text-gold border-b border-gold/20 pb-2 mb-4">
              Get in Touch
            </h3>
            <ul className="space-y-3 text-sm font-light text-cream/85">
              <li className="flex items-start space-x-2.5">
                <MapPin className="w-4.5 h-4.5 text-gold shrink-0 mt-0.5" />
                <span className="leading-relaxed">123 Bakery Lane, Sweet Suite, CakeTown</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="w-4.5 h-4.5 text-gold shrink-0" />
                <a href="tel:+15551234567" className="hover:text-gold transition-colors duration-200">+1 (555) 123-4567</a>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="w-4.5 h-4.5 text-gold shrink-0" />
                <a href="mailto:hello@caketown.com" className="hover:text-gold transition-colors duration-200">hello@caketown.com</a>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Legal Copyright */}
      <div className="bg-[#2B1E18] text-cream/50 py-6 border-t border-gold/5 text-center text-xs tracking-wide">
        <p>&copy; {currentYear} CakeTown Patisserie. All rights reserved. Designed with love and sugar.</p>
      </div>
    </footer>
  );
}
