import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';
import { useNotificationStore } from '../../features/notifications/store';

export default function Contact() {
  const { addToast } = useNotificationStore();

  const handleContactSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('fullName') as string;
    const email = formData.get('email') as string;
    
    if (!name || !email) return;

    addToast(`Thank you, ${name}! Your inquiry has been sent. We will email you at ${email} shortly.`, 'success');
    e.currentTarget.reset();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="font-serif text-4xl font-extrabold text-chocolate">Contact CakeTown</h1>
        <p className="text-sm text-chocolate-light font-light max-w-md mx-auto">
          Have a question about custom wedding cakes, bento text, or catering? Get in touch with us!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Info Sidebar Column */}
        <div className="lg:col-span-4 bg-chocolate text-cream rounded-3xl p-8 flex flex-col justify-between space-y-8 relative overflow-hidden shadow-lg border border-gold/10">
          <div className="absolute top-0 right-0 -translate-y-1/3 translate-x-1/3 w-32 h-32 rounded-full bg-gold/15 blur-xl" />
          
          <div className="space-y-6 relative z-10">
            <h2 className="font-serif text-2xl font-bold tracking-wide">CakeTown Patisserie</h2>
            <p className="text-xs text-cream/70 font-light leading-relaxed">
              Pop by our shop to smell the fresh sourdough and browse our glass cake inventory!
            </p>

            <ul className="space-y-4 pt-4 text-sm font-light text-cream/90">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <span>123 Bakery Lane, Sweet Suite, CakeTown</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-gold shrink-0" />
                <a href="tel:+15551234567" className="hover:text-gold transition-colors">+1 (555) 123-4567</a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-gold shrink-0" />
                <a href="mailto:hello@caketown.com" className="hover:text-gold transition-colors">hello@caketown.com</a>
              </li>
            </ul>
          </div>

          <div className="space-y-3 pt-6 border-t border-gold/15 relative z-10">
            <h3 className="font-serif text-base font-semibold text-gold flex items-center space-x-2">
              <Clock className="w-4.5 h-4.5" />
              <span>Baking Hours</span>
            </h3>
            <div className="text-xs font-light space-y-1 text-cream/80">
              <p><span className="font-medium text-cream">Mon - Fri:</span> 08:00 AM - 09:00 PM</p>
              <p><span className="font-medium text-cream">Sat - Sun:</span> 09:00 AM - 10:00 PM</p>
            </div>
          </div>
        </div>

        {/* Form Column */}
        <div className="lg:col-span-8 bg-[#FFF8F0] border border-chocolate/5 rounded-3xl p-8 luxury-shadow-sm flex flex-col justify-between">
          <form onSubmit={handleContactSubmit} className="space-y-6">
            <h2 className="font-serif text-2xl font-bold text-chocolate">Send an Inquiry</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-chocolate/75 uppercase tracking-wider" htmlFor="fullName">Full Name</label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  required
                  placeholder="e.g. John Doe"
                  className="w-full px-4 py-2.5 rounded-xl border border-chocolate/10 bg-[#FFF8F0] text-chocolate placeholder-chocolate/30 text-sm focus:outline-none focus:border-gold"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-chocolate/75 uppercase tracking-wider" htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  placeholder="e.g. john@example.com"
                  className="w-full px-4 py-2.5 rounded-xl border border-chocolate/10 bg-[#FFF8F0] text-chocolate placeholder-chocolate/30 text-sm focus:outline-none focus:border-gold"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-chocolate/75 uppercase tracking-wider" htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                required
                placeholder="How can we help you?"
                className="w-full px-4 py-2.5 rounded-xl border border-chocolate/10 bg-[#FFF8F0] text-chocolate placeholder-chocolate/30 text-sm focus:outline-none focus:border-gold"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-chocolate/75 uppercase tracking-wider" htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                placeholder="Tell us details (e.g. customized text, party size, wedding date)..."
                className="w-full px-4 py-2.5 rounded-xl border border-chocolate/10 bg-[#FFF8F0] text-chocolate placeholder-chocolate/30 text-sm focus:outline-none focus:border-gold resize-none"
              />
            </div>

            <button
              type="submit"
              className="flex items-center justify-center space-x-2 bg-chocolate hover:bg-gold text-cream font-semibold px-6 py-3 rounded-full text-sm transition-all duration-300 shadow cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Send Message</span>
            </button>
          </form>
        </div>

      </div>

      {/* Styled Google Maps Mock Container */}
      <div className="rounded-3xl overflow-hidden h-96 relative border border-chocolate/10 shadow-sm bg-cream-dark/15">
        {/* Mock map background */}
        <div className="absolute inset-0 bg-[#f4ebd0] flex flex-col items-center justify-center text-center p-6 space-y-4">
          <div className="w-12 h-12 rounded-full bg-chocolate text-gold flex items-center justify-center shadow-md animate-bounce">
            <MapPin className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-serif text-lg font-bold text-chocolate">CakeTown Bakery Map Location</h3>
            <p className="text-xs text-chocolate-light font-light mt-1">123 Bakery Lane, Sweet Suite, CakeTown</p>
            <span className="inline-block mt-3 text-[10px] uppercase font-bold tracking-widest bg-gold text-cream px-3 py-1 rounded-full">
              Mock Embed
            </span>
          </div>
        </div>

        {/* Decorative Grid Lines to make it feel map-like */}
        <div className="absolute inset-0 pointer-events-none opacity-20 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

    </div>
  );
}
