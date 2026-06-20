import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/Cart';
import WishlistDrawer from './components/Wishlist';
import ToastContainer from './components/Toast';

import Home from './pages/Home';
import Products from './pages/Products';
import About from './pages/About';
import Contact from './pages/Contact';
import Checkout from './pages/Checkout';

// Initialize React Query client for async integrations
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <div className="flex flex-col min-h-screen bg-[#FFF8F0] text-[#5C4033] font-sans antialiased selection:bg-soft-pink selection:text-chocolate">
          {/* Sticky Header & Banner */}
          <Navbar />
          
          {/* Routed Views */}
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/checkout" element={<Checkout />} />
            </Routes>
          </main>
          
          {/* Shared footer */}
          <Footer />

          {/* Portal overlays & toast lists */}
          <CartDrawer />
          <WishlistDrawer />
          <ToastContainer />
        </div>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
