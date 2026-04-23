import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, ShoppingBag } from 'lucide-react';
import axios from 'axios';
import { useCart } from '../contexts/CartContext';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const CATEGORY_LABELS = {
  all: 'All', bars: 'Bars', truffles: 'Truffles',
  gift_boxes: 'Gift Boxes', custom: 'Custom'
};

function ProductCard({ product, index }) {
  const { addItem } = useCart();
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      data-testid={`shop-product-${product.id}`}
      className="group"
      style={{ border: '1px solid rgba(212,175,55,0.08)' }}
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ aspectRatio: '4/3' }}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {product.featured && (
          <div className="absolute top-3 left-3 px-3 py-1 text-[10px] uppercase tracking-[0.2em]"
            style={{ background: '#D4AF37', color: '#0F0B0A' }}>
            Featured
          </div>
        )}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: 'linear-gradient(to top, rgba(15,11,10,0.9) 0%, transparent 50%)' }} />
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button
            data-testid={`add-to-cart-shop-${product.id}`}
            onClick={() => addItem(product)}
            className="w-full py-3 text-xs uppercase tracking-[0.2em] font-medium flex items-center justify-center gap-2 transition-colors duration-200 hover:bg-[#F3D060]"
            style={{ background: '#D4AF37', color: '#0F0B0A' }}
          >
            <ShoppingBag size={14} strokeWidth={1.5} />
            Add to Cart
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="p-5" style={{ background: '#1A1311' }}>
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <Link to={`/product/${product.id}`} data-testid={`product-link-${product.id}`}>
              <h3 className="font-['Cormorant_Garamond'] text-xl text-[#F5EFE6] hover:text-[#D4AF37] transition-colors leading-tight mb-1">
                {product.name}
              </h3>
            </Link>
            <p className="text-xs text-[#B5A99F] uppercase tracking-[0.1em]">{product.weight}</p>
          </div>
        </div>
        <p className="text-sm text-[#B5A99F] mb-4 line-clamp-2 leading-relaxed">{product.subtitle}</p>

        {/* Flavor notes */}
        <div className="flex flex-wrap gap-2 mb-4">
          {product.flavor_notes?.slice(0, 3).map(note => (
            <span key={note} className="text-[10px] uppercase tracking-[0.15em] px-2 py-1 text-[#D4AF37]"
              style={{ border: '1px solid rgba(212,175,55,0.25)' }}>
              {note}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <span className="font-['Cormorant_Garamond'] text-2xl text-[#D4AF37]">${product.price.toFixed(2)}</span>
          <div className="flex items-center gap-1.5">
            <Star size={12} className="text-[#D4AF37]" fill="#D4AF37" />
            <span className="text-xs text-[#B5A99F]">{product.rating} ({product.reviews})</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('all');
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    axios.get(`${API}/categories`).then(r => setCategories(['all', ...r.data])).catch(() => setCategories(['all']));
  }, [setCategories]);

  useEffect(() => {
    setLoading(true);
    const url = activeCategory === 'all' ? `${API}/products` : `${API}/products?category=${activeCategory}`;
    axios.get(url)
      .then(r => { setProducts(r.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [activeCategory]);

  return (
    <main data-testid="shop-page" className="min-h-screen">
      {/* Header */}
      <section
        className="pt-36 pb-16 px-6 md:px-12 lg:px-24 text-center"
        style={{ background: 'linear-gradient(to bottom, #0A0706, #0F0B0A)' }}
      >
        <motion.p
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
          className="text-xs uppercase tracking-[0.4em] text-[#D4AF37] mb-4"
        >
          The Collection
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="font-['Cormorant_Garamond'] text-5xl sm:text-6xl lg:text-7xl font-light text-[#F5EFE6]"
        >
          Our Creations
        </motion.h1>
      </section>

      {/* Category Filter */}
      <div
        className="sticky top-20 z-30 px-6 md:px-12 lg:px-24 py-5 flex items-center gap-6 overflow-x-auto"
        style={{ background: 'rgba(15,11,10,0.95)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(212,175,55,0.08)' }}
      >
        {categories.map(cat => (
          <button
            key={cat}
            data-testid={`category-filter-${cat}`}
            onClick={() => setActiveCategory(cat)}
            className="flex-shrink-0 text-xs uppercase tracking-[0.2em] transition-all duration-300 pb-1"
            style={{
              color: activeCategory === cat ? '#D4AF37' : '#B5A99F',
              borderBottom: activeCategory === cat ? '1px solid #D4AF37' : '1px solid transparent',
            }}
          >
            {CATEGORY_LABELS[cat] || cat.replace('_', ' ')}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <section className="px-6 md:px-12 lg:px-24 py-12" style={{ background: '#0F0B0A' }}>
        <div className="max-w-7xl mx-auto">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={`skeleton-${i}`} className="animate-pulse" style={{ background: '#1A1311', border: '1px solid rgba(212,175,55,0.05)', aspectRatio: '4/5' }} />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </div>
          )}

          {!loading && products.length === 0 && (
            <div className="text-center py-20">
              <p className="text-[#B5A99F] text-sm uppercase tracking-[0.2em]">No products found</p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
