import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCartStore } from '../../features/cart/store';
import { orderService } from '../../services/orderService';
import { useNotificationStore } from '../../features/notifications/store';
import { CreditCard, ShoppingBag, Truck, Gift, ClipboardCheck, ArrowLeft, Loader2, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Checkout() {
  const { addToast } = useNotificationStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderResult, setOrderResult] = useState<{ success: boolean; orderId: string } | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal' | 'cash'>('card');

  const {
    items,
    coupon,
    getSubtotal,
    getDiscountAmount,
    getTotal,
    clearCart,
  } = useCartStore();

  const subtotal = getSubtotal();
  const discount = getDiscountAmount();
  const delivery = subtotal > 40 || subtotal === 0 ? 0 : 4.99; // Delivery is free over $40
  const grandTotal = getTotal() + delivery;

  const handleCheckoutSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (items.length === 0) {
      addToast('Your cart is empty. Add items before checking out!', 'error');
      return;
    }

    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);
    
    const shippingInfo = {
      fullName: formData.get('fullName') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      address: formData.get('address') as string,
      city: formData.get('city') as string,
      zipCode: formData.get('zipCode') as string,
      notes: formData.get('notes') as string,
    };

    try {
      const result = await orderService.submitOrder({
        shippingInfo,
        paymentMethod,
        items,
        subtotal,
        discount,
        total: grandTotal,
      });

      setOrderResult(result);
      addToast('Order placed successfully!', 'success');
      clearCart(); // Clear cart state on successful checkout
    } catch (err: any) {
      addToast(err.message || 'Checkout failed. Please try again.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  // If order is completed successfully, render the Confirmation screen
  if (orderResult) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-6">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', damping: 15 }}
          className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto"
        >
          <CheckCircle2 className="w-12 h-12" />
        </motion.div>

        <div className="space-y-2">
          <h1 className="font-serif text-3xl font-extrabold text-chocolate">Order Confirmed!</h1>
          <p className="text-sm text-chocolate-light font-light">
            Thank you for ordering with CakeTown. Your bakers are already warming up the ovens!
          </p>
        </div>

        <div className="bg-cream-dark/15 border border-chocolate/5 rounded-2xl p-6 text-left space-y-3.5 max-w-md mx-auto">
          <div className="flex justify-between text-xs text-chocolate/55 font-medium border-b border-chocolate/5 pb-2">
            <span>Order Number</span>
            <span className="font-bold text-chocolate uppercase">{orderResult.orderId}</span>
          </div>
          <div className="flex justify-between text-xs text-chocolate/55 font-medium border-b border-chocolate/5 pb-2">
            <span>Estimated Delivery</span>
            <span className="font-bold text-gold-dark">Today, within 2 Hours</span>
          </div>
          <div className="flex justify-between text-xs text-chocolate/55 font-medium">
            <span>Notification Sent</span>
            <span className="font-bold text-chocolate">Check your email inbox</span>
          </div>
        </div>

        <div className="pt-4">
          <Link
            to="/products"
            className="inline-flex items-center space-x-2 bg-chocolate hover:bg-gold text-cream font-semibold px-8 py-3.5 rounded-full transition-all duration-300 shadow cursor-pointer"
          >
            <span>Back to Menu</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Back to Products */}
      <Link to="/products" className="inline-flex items-center space-x-1.5 text-xs font-bold text-chocolate-light hover:text-chocolate uppercase tracking-wider">
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Menu</span>
      </Link>

      <h1 className="font-serif text-3xl font-extrabold text-chocolate border-b border-chocolate/5 pb-4">Checkout</h1>

      {items.length === 0 ? (
        <div className="text-center py-16 space-y-4">
          <div className="w-16 h-16 rounded-full bg-cream-dark/20 flex items-center justify-center text-chocolate/30 mx-auto">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <h2 className="font-serif text-xl font-bold text-chocolate">Your bag is empty</h2>
          <p className="text-xs text-chocolate-light font-light max-w-xs mx-auto">
            You must add yummy bakery items to your cart before proceeding to the checkout.
          </p>
          <Link
            to="/products"
            className="inline-block bg-chocolate hover:bg-gold text-cream text-xs font-semibold px-5 py-2.5 rounded-full transition-all cursor-pointer"
          >
            Go to Menu
          </Link>
        </div>
      ) : (
        <form onSubmit={handleCheckoutSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Form Info */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Delivery address details */}
            <div className="bg-[#FFF8F0] border border-chocolate/5 rounded-3xl p-6 space-y-5 luxury-shadow-sm">
              <h2 className="font-serif text-xl font-bold text-chocolate flex items-center space-x-2">
                <Truck className="w-5 h-5 text-gold-dark" />
                <span>Delivery Address</span>
              </h2>

              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-chocolate/75 uppercase tracking-wider" htmlFor="fullName">Receiver Name</label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    required
                    placeholder="Full name of recipient"
                    className="w-full px-4 py-2.5 rounded-xl border border-chocolate/10 bg-[#FFF8F0] text-chocolate text-sm focus:outline-none focus:border-gold"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-chocolate/75 uppercase tracking-wider" htmlFor="email">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      placeholder="e.g. name@example.com"
                      className="w-full px-4 py-2.5 rounded-xl border border-chocolate/10 bg-[#FFF8F0] text-chocolate text-sm focus:outline-none focus:border-gold"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-chocolate/75 uppercase tracking-wider" htmlFor="phone">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      placeholder="e.g. +1 (555) 000-0000"
                      className="w-full px-4 py-2.5 rounded-xl border border-chocolate/10 bg-[#FFF8F0] text-chocolate text-sm focus:outline-none focus:border-gold"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-chocolate/75 uppercase tracking-wider" htmlFor="address">Street Address</label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    required
                    placeholder="Apartment, suite, street address"
                    className="w-full px-4 py-2.5 rounded-xl border border-chocolate/10 bg-[#FFF8F0] text-chocolate text-sm focus:outline-none focus:border-gold"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-chocolate/75 uppercase tracking-wider" htmlFor="city">City</label>
                    <input
                      type="text"
                      id="city"
                      name="city"
                      required
                      placeholder="e.g. New York"
                      className="w-full px-4 py-2.5 rounded-xl border border-chocolate/10 bg-[#FFF8F0] text-chocolate text-sm focus:outline-none focus:border-gold"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-chocolate/75 uppercase tracking-wider" htmlFor="zipCode">Zip Code</label>
                    <input
                      type="text"
                      id="zipCode"
                      name="zipCode"
                      required
                      placeholder="e.g. 10001"
                      className="w-full px-4 py-2.5 rounded-xl border border-chocolate/10 bg-[#FFF8F0] text-chocolate text-sm focus:outline-none focus:border-gold"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-chocolate/75 uppercase tracking-wider" htmlFor="notes">Order Notes (Optional)</label>
                  <textarea
                    id="notes"
                    name="notes"
                    rows={2}
                    placeholder="Write card text (e.g. 'Happy Birthday Oliver!') or gate instructions..."
                    className="w-full px-4 py-2.5 rounded-xl border border-chocolate/10 bg-[#FFF8F0] text-chocolate text-sm focus:outline-none focus:border-gold resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Payment Method toggling */}
            <div className="bg-[#FFF8F0] border border-chocolate/5 rounded-3xl p-6 space-y-5 luxury-shadow-sm">
              <h2 className="font-serif text-xl font-bold text-chocolate flex items-center space-x-2">
                <CreditCard className="w-5 h-5 text-gold-dark" />
                <span>Payment Method</span>
              </h2>

              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'card', name: 'Credit Card' },
                  { id: 'paypal', name: 'PayPal' },
                  { id: 'cash', name: 'Cash on Delivery' },
                ].map((method) => {
                  const isActive = paymentMethod === method.id;
                  return (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setPaymentMethod(method.id as any)}
                      className={`px-3 py-3 border rounded-2xl text-xs font-semibold text-center tracking-wide transition-all cursor-pointer ${
                        isActive
                          ? 'border-chocolate bg-chocolate text-cream shadow-sm'
                          : 'border-chocolate/10 bg-cream-dark/5 hover:bg-cream-dark/15 text-chocolate/80'
                      }`}
                    >
                      {method.name}
                    </button>
                  );
                })}
              </div>

              {/* Show dummy form depending on selection */}
              {paymentMethod === 'card' && (
                <div className="space-y-4 pt-2">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-chocolate/65 uppercase tracking-wider">Card Number</label>
                    <input
                      type="text"
                      required
                      placeholder="XXXX XXXX XXXX XXXX"
                      maxLength={19}
                      className="w-full px-4 py-2.5 rounded-xl border border-chocolate/10 bg-[#FFF8F0] text-chocolate text-sm focus:outline-none focus:border-gold"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-chocolate/65 uppercase tracking-wider">Expiry Date</label>
                      <input
                        type="text"
                        required
                        placeholder="MM/YY"
                        maxLength={5}
                        className="w-full px-4 py-2.5 rounded-xl border border-chocolate/10 bg-[#FFF8F0] text-chocolate text-sm focus:outline-none focus:border-gold"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-chocolate/65 uppercase tracking-wider">CVV</label>
                      <input
                        type="password"
                        required
                        placeholder="***"
                        maxLength={3}
                        className="w-full px-4 py-2.5 rounded-xl border border-chocolate/10 bg-[#FFF8F0] text-chocolate text-sm focus:outline-none focus:border-gold"
                      />
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === 'paypal' && (
                <p className="text-xs text-chocolate/60 bg-gold/5 p-4 rounded-2xl border border-gold/15 leading-relaxed font-light">
                  You will be redirected to the secure PayPal site after placing the order to authorize your transaction.
                </p>
              )}

              {paymentMethod === 'cash' && (
                <p className="text-xs text-chocolate/60 bg-gold/5 p-4 rounded-2xl border border-gold/15 leading-relaxed font-light">
                  Please keep exact cash ready upon delivery. Our couriers do not carry heavy change.
                </p>
              )}
            </div>

          </div>

          {/* Right Column: Order breakdown */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <div className="bg-[#FFF8F0] border border-chocolate/5 rounded-3xl p-6 space-y-5 luxury-shadow-sm">
              <h2 className="font-serif text-xl font-bold text-chocolate flex items-center space-x-2">
                <ClipboardCheck className="w-5 h-5 text-gold-dark" />
                <span>Order Summary</span>
              </h2>

              {/* Items List */}
              <div className="max-h-60 overflow-y-auto space-y-3.5 pr-2">
                {items.map((item) => (
                  <div key={item.product.id} className="flex justify-between items-center text-sm">
                    <div className="flex items-center space-x-3 pr-2 min-w-0">
                      <img src={item.product.image} alt={item.product.name} className="w-10 h-10 rounded-lg object-cover shrink-0" />
                      <span className="font-semibold text-chocolate truncate">
                        {item.product.name} <span className="text-xs text-chocolate/55 font-medium">x{item.quantity}</span>
                      </span>
                    </div>
                    <span className="font-bold text-chocolate shrink-0">${(item.product.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              {/* Calculation list */}
              <div className="border-t border-chocolate/5 pt-4 space-y-2 text-sm text-chocolate/80">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-chocolate">${subtotal.toFixed(2)}</span>
                </div>
                {coupon && (
                  <div className="flex justify-between text-emerald-700">
                    <span className="flex items-center space-x-1">
                      <Gift className="w-4 h-4 shrink-0" />
                      <span>Discount ({coupon.code})</span>
                    </span>
                    <span className="font-semibold">-${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Delivery Charge</span>
                  <span className="font-semibold text-chocolate">
                    {delivery === 0 ? <span className="text-emerald-700 font-bold uppercase tracking-wider text-xs">Free</span> : `$${delivery.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-base font-bold text-chocolate pt-2.5 border-t border-chocolate/5">
                  <span>Grand Total</span>
                  <span className="text-lg text-gold-dark">${grandTotal.toFixed(2)}</span>
                </div>
              </div>

              {/* Checkout Submit Trigger Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center space-x-2 bg-chocolate hover:bg-gold text-cream font-bold py-3.5 rounded-full tracking-wide shadow-md hover:shadow-lg disabled:bg-chocolate/40 disabled:cursor-not-allowed transition-all duration-300 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4.5 h-4.5 animate-spin" />
                    <span>Processing Payment...</span>
                  </>
                ) : (
                  <span>Place Order (${grandTotal.toFixed(2)})</span>
                )}
              </button>
            </div>
          </div>

        </form>
      )}
    </div>
  );
}
