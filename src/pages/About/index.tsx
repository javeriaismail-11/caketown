import { motion } from 'framer-motion';
import { ShieldCheck, Heart, Sparkles } from 'lucide-react';

export default function About() {
  const steps = [
    {
      no: '01',
      title: 'Sourcing Ingredients',
      desc: 'We select premium, organic dairy, farm-fresh eggs, and rich single-origin chocolates.',
    },
    {
      no: '02',
      title: 'Small-Batch Baking',
      desc: 'All batters are mixed by hand and baked in micro-batches to guarantee fluffiness and moistness.',
    },
    {
      no: '03',
      title: 'Hand-Piped Decoration',
      desc: 'Our pastry designers hand-pipe buttercream writing, arrange flowers, and top cakes with gold flakes.',
    },
    {
      no: '04',
      title: 'Same-Day Courier',
      desc: 'Sweets are cooled, packaged in insulated premium boxes, and delivered right to your door.',
    },
  ];

  const team = [
    {
      name: 'Victoria Saint-Pierre',
      role: 'Founder & Head Patissier',
      image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=400',
      bio: 'Trained in Paris, Victoria spent 10 years crafting luxury desserts before founding CakeTown.',
    },
    {
      name: 'Julian Vance',
      role: 'Master Cake Designer',
      image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&q=80&w=400',
      bio: 'Julian is our bento and celebration cake artist, known for his unique pastel calligraphy.',
    },
    {
      name: 'Mia Thorne',
      role: 'Lead Chocolatier',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400',
      bio: 'Mia selects single-origin cocoa bars and mixes fudge recipes for our signature brownies.',
    },
  ];

  return (
    <div className="space-y-20 pb-16">
      
      {/* Intro Banner */}
      <section className="relative bg-gradient-to-b from-[#FFF0F2] to-[#FFF8F0] py-20 text-center">
        <div className="max-w-3xl mx-auto px-4 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center space-x-1.5 bg-chocolate/5 px-3 py-1 rounded-full text-chocolate text-xs font-semibold uppercase tracking-wider"
          >
            <Sparkles className="w-3.5 h-3.5 text-gold-dark" />
            <span>Our Story</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl font-extrabold text-chocolate"
          >
            Baking Stories Worth Sharing
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base text-chocolate-light font-light leading-relaxed"
          >
            Established in 2021, CakeTown was born from a simple desire: to bring Parisian-quality, artisanal pastries and customized celebration cakes directly to people's doorsteps.
          </motion.p>
        </div>
      </section>

      {/* Brand values / Mission */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="relative aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden bg-cream-dark/20 shadow-lg border border-chocolate/5">
          <img
            src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800"
            alt="Baking Ingredients"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-6">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-dark">Our Philosophy</span>
          <h2 className="font-serif text-3xl font-extrabold text-chocolate leading-tight">
            We never cut corners on flavor, texture, or love.
          </h2>
          <p className="text-sm text-chocolate/85 leading-relaxed font-light">
            At CakeTown, we believe that a cake is not just food—it is the center of a celebration, a gift, or a quiet moment of pure indulgence. That is why we refuse to use artificial preservatives, hydrogenated oils, or cheap replacements.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
            <div className="flex items-start space-x-3">
              <ShieldCheck className="w-5 h-5 text-gold-dark shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-chocolate text-sm">Pure Ingredients</h4>
                <p className="text-xs text-chocolate-light font-light mt-0.5">Grass-fed butter and organic berries.</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Heart className="w-5 h-5 text-gold-dark shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-chocolate text-sm">Handcrafted Always</h4>
                <p className="text-xs text-chocolate-light font-light mt-0.5">Small batches baked by expert hands.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Baking Process Timeline */}
      <section className="bg-chocolate text-cream py-16 border-y border-gold/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-gold">The Craft</span>
            <h2 className="font-serif text-3xl font-extrabold">How We Bake</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {steps.map((step) => (
              <div key={step.no} className="relative space-y-4">
                <span className="font-serif text-5xl font-extrabold text-gold/25 block">{step.no}</span>
                <h3 className="font-serif text-lg font-bold tracking-wide text-gold">{step.title}</h3>
                <p className="text-xs text-cream/70 leading-relaxed font-light">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Profiles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-dark">Our Artisans</span>
          <h2 className="font-serif text-3xl font-extrabold text-chocolate">Meet the Bakers</h2>
          <p className="text-sm text-chocolate-light font-light max-w-md mx-auto">
            Our talented team of pastry chefs and designers bring sweet ideas to life daily.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member) => (
            <div key={member.name} className="bg-[#FFF8F0] border border-chocolate/5 rounded-2xl overflow-hidden luxury-shadow-sm flex flex-col items-center text-center p-6 space-y-4">
              <div className="w-28 h-28 rounded-full overflow-hidden border-2 border-gold bg-cream-dark/25">
                <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
              </div>
              <div className="space-y-1">
                <h3 className="font-serif text-lg font-bold text-chocolate">{member.name}</h3>
                <span className="text-xs text-gold-dark font-semibold uppercase tracking-wider">{member.role}</span>
              </div>
              <p className="text-xs text-chocolate-light leading-relaxed font-light px-2">
                {member.bio}
              </p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
