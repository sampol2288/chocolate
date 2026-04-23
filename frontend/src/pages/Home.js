import { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';
import axios from 'axios';
import ChocolateHero from '../three/ChocolateHero';
import { useCart } from '../contexts/CartContext';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const PROCESS_STEPS = [
  { num: '01', title: 'Origin', desc: 'Single-origin cacao, hand-selected from rainforest farms in Peru, Madagascar, and Ecuador.' },
  { num: '02', title: 'Ferment', desc: 'Natural fermentation for 5–7 days to develop the complex flavour precursors unique to each origin.' },
  { num: '03', title: 'Roast', desc: 'Slow-roasted at low temperature to coax out the deepest flavours without burning the delicate notes.' },
  { num: '04', title: 'Craft', desc: 'Stone-ground for 72 hours, tempered by hand, and moulded into our signature forms.' },
];

function ProductCard({ product }) {
  const { addItem } = useCart();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      data-testid={`product-card-${product.id}`}
      className="group relative tilt-card"
      style={{ border: '1px solid rgba(212,175,55,0.1)' }}
    >
      <div className="relative overflow-hidden" style={{ aspectRatio: '4/3' }}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: 'linear-gradient(to top, rgba(15,11,10,0.8) 0%, transparent 60%)' }} />
        <button
          data-testid={`quick-add-${product.id}`}
          onClick={() => addItem(product)}
          className="absolute bottom-4 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0 py-2 px-6 text-xs uppercase tracking-[0.2em]"
          style={{ background: '#D4AF37', color: '#0F0B0A', transform: 'translateX(-50%)' }}
        >
          Add to Cart
        </button>
      </div>
      <div className="p-5" style={{ background: '#1A1311' }}>
        <Link to={`/product/${product.id}`}>
          <h3 className="font-['Cormorant_Garamond'] text-xl text-[#F5EFE6] mb-1 hover:text-[#D4AF37] transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="text-xs text-[#B5A99F] mb-3 line-clamp-2">{product.subtitle}</p>
        <div className="flex items-center justify-between">
          <span className="font-['Cormorant_Garamond'] text-xl text-[#D4AF37]">${product.price.toFixed(2)}</span>
          <div className="flex items-center gap-1">
            <Star size={11} className="text-[#D4AF37]" fill="#D4AF37" />
            <span className="text-xs text-[#B5A99F]">{product.rating}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const processRef = useRef(null);
  const processInView = useInView(processRef, { once: true, amount: 0.2 });

  useEffect(() => {
    axios.get(`${API}/products?featured=true`).then(r => setFeatured(r.data)).catch(() => {});
  }, [setFeatured]);

  return (
    <main data-testid="home-page">
      {/* ── Hero ── */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden" data-testid="hero-section"
        style={{ background: '#FAF5EF' }}>
        <ChocolateHero />
        {/* Top gradient so nav links remain readable */}
        <div className="absolute top-0 left-0 right-0 h-36 z-[1] pointer-events-none"
          style={{ background: 'linear-gradient(to bottom, rgba(26,15,10,0.35) 0%, transparent 100%)' }} />
        {/* Soft vignette at bottom for smooth transition to next section */}
        <div className="absolute bottom-0 left-0 right-0 h-40 z-[1] pointer-events-none"
          style={{ background: 'linear-gradient(to top, rgba(15,11,10,0.45) 0%, transparent 100%)' }} />
        {/* Hero Content */}
        <div className="relative z-[2] text-center px-6 max-w-4xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8 }}
            className="text-xs uppercase tracking-[0.4em] text-[#D4AF37] mb-6"
            style={{ textShadow: '0 1px 4px rgba(250,245,239,0.8)' }}
          >
            Food of the Gods
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.9 }}
            className="font-['Cormorant_Garamond'] text-5xl sm:text-6xl lg:text-8xl font-light leading-none tracking-tight mb-6"
            style={{ color: '#1A0F0A', textShadow: '0 2px 12px rgba(250,245,239,0.6)' }}
          >
            THÉOBROMA
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.8 }}
            className="text-base sm:text-lg mb-10 font-light tracking-wide max-w-xl mx-auto"
            style={{ color: '#5C3A2A' }}
          >
            Crafted from the rarest cacao on earth. An experience beyond chocolate.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.7 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/shop">
              <button data-testid="hero-shop-btn" className="px-10 py-4 text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#F3D060] transition-all duration-300" style={{ background: '#D4AF37', color: '#1A0F0A' }}>
                Explore Collection
              </button>
            </Link>
            <Link to="/story">
              <button data-testid="hero-story-btn" className="px-10 py-4 text-xs uppercase tracking-[0.2em] hover:bg-[#1A0F0A] hover:text-[#FAF5EF] transition-all duration-300" style={{ border: '1px solid rgba(26,15,10,0.4)', color: '#1A0F0A' }}>
                Our Story
              </button>
            </Link>
          </motion.div>
        </div>
        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[2] flex flex-col items-center gap-2"
        >
          <span className="text-xs uppercase tracking-[0.3em]" style={{ color: '#5C3A2A' }}>Scroll</span>
          <div className="w-px h-12 animate-shimmer" style={{ background: 'linear-gradient(to bottom, #5C3A2A, transparent)' }} />
        </motion.div>
      </section>

      {/* ── Story Teaser ── */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24" data-testid="story-teaser-section">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }} viewport={{ once: true }}
          >
            <div className="relative overflow-hidden" style={{ aspectRatio: '4/5' }}>
              <img src="https://images.pexels.com/photos/14436361/pexels-photo-14436361.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Cacao pods in rainforest"
                className="w-full h-full object-cover" />
              <div className="absolute inset-0" style={{ border: '1px solid rgba(212,175,55,0.2)' }} />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }} viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] mb-6">The Origin</p>
            <h2 className="font-['Cormorant_Garamond'] text-4xl sm:text-5xl font-light text-[#F5EFE6] mb-6 leading-tight">
              From Ancient<br />Rainforest to<br />Your Hands
            </h2>
            <p className="text-[#B5A99F] leading-relaxed mb-8 text-base">
              Deep in the Peruvian Amazon, cacao trees over three hundred years old still bear the same pods that once fuelled the ceremonies of ancient civilizations. We travel to find them. We bring their story to you.
            </p>
            <Link to="/story">
              <button data-testid="story-teaser-btn" className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#D4AF37] hover:gap-5 transition-all duration-300 group">
                Discover the Full Story <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── Featured Products ── */}
      <section className="py-24 px-6 md:px-12 lg:px-24" data-testid="featured-products-section"
        style={{ background: '#0A0706' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] mb-4">The Collection</p>
            <h2 className="font-['Cormorant_Garamond'] text-4xl sm:text-5xl font-light text-[#F5EFE6]">
              Featured Creations
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {featured.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
          <div className="text-center">
            <Link to="/shop">
              <button data-testid="view-all-btn" className="px-10 py-4 text-xs uppercase tracking-[0.2em] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0F0B0A] transition-all duration-300" style={{ border: '1px solid rgba(212,175,55,0.4)' }}>
                View All Creations
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Process Steps ── */}
      <section ref={processRef} className="py-24 md:py-32 px-6 md:px-12 lg:px-24" data-testid="process-section">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] mb-4">Our Method</p>
            <h2 className="font-['Cormorant_Garamond'] text-4xl sm:text-5xl font-light text-[#F5EFE6]">The Artisan Process</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROCESS_STEPS.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 30 }}
                animate={processInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                data-testid={`process-step-${i + 1}`}
                className="relative"
              >
                <div className="font-['Cormorant_Garamond'] text-5xl font-light text-[#D4AF37] opacity-30 mb-4">{step.num}</div>
                <div className="w-8 h-px mb-4" style={{ background: '#D4AF37' }} />
                <h3 className="font-['Cormorant_Garamond'] text-xl text-[#F5EFE6] mb-3">{step.title}</h3>
                <p className="text-sm text-[#B5A99F] leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Quote Banner ── */}
      <section className="py-24 px-6 text-center" style={{ background: '#1A1311', borderTop: '1px solid rgba(212,175,55,0.1)', borderBottom: '1px solid rgba(212,175,55,0.1)' }}>
        <motion.blockquote
          initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }} viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <p className="font-['Cormorant_Garamond'] text-2xl sm:text-3xl lg:text-4xl font-light italic text-[#F5EFE6] mb-6 leading-relaxed">
            "Chocolate is not merely a flavour. It is a memory, a ritual, and an act of love — condensed into something small enough to hold in your palm."
          </p>
          <cite className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] not-italic">— Théobroma Master Chocolatier</cite>
        </motion.blockquote>
      </section>
    </main>
  );
}
