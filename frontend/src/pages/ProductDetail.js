import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, ShoppingBag, ArrowLeft, Minus, Plus, RotateCcw } from 'lucide-react';
import axios from 'axios';
import { useCart } from '../contexts/CartContext';
import ProductViewer3D from '../three/ProductViewer3D';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [qty, setQty] = useState(1);
  const [view, setView] = useState('image'); // 'image' | '3d'
  const [loading, setLoading] = useState(true);
  const { addItem } = useCart();

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    setView('image');
    setQty(1);
    axios.get(`${API}/products/${id}`)
      .then(r => {
        setProduct(r.data);
        axios.get(`${API}/products?category=${r.data.category}`)
          .then(rr => setRelated(rr.data.filter(p => p.id !== id).slice(0, 3)));
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20" style={{ background: '#0F0B0A' }}>
        <div className="text-center">
          <div className="w-12 h-12 border border-[#D4AF37] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-xs uppercase tracking-[0.2em] text-[#B5A99F]">Loading...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20" style={{ background: '#0F0B0A' }}>
        <div className="text-center">
          <p className="text-[#B5A99F] mb-4">Product not found</p>
          <Link to="/shop"><button className="text-xs uppercase tracking-[0.2em] text-[#D4AF37]">Back to Shop</button></Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => { addItem(product, qty); };

  return (
    <main data-testid="product-detail-page" className="min-h-screen pt-24" style={{ background: '#0F0B0A' }}>
      {/* Back */}
      <div className="px-6 md:px-12 lg:px-24 mb-8">
        <Link to="/shop" data-testid="back-to-shop" className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#B5A99F] hover:text-[#D4AF37] transition-colors">
          <ArrowLeft size={14} /> Back to Shop
        </Link>
      </div>

      {/* Main Product */}
      <div className="px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-24">
          {/* Media */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
            {/* View Toggle */}
            <div className="flex gap-0 mb-4 inline-flex" style={{ border: '1px solid rgba(212,175,55,0.2)' }}>
              <button
                data-testid="view-image-btn"
                onClick={() => setView('image')}
                className="px-5 py-2 text-xs uppercase tracking-[0.15em] transition-all duration-200"
                style={{
                  background: view === 'image' ? 'rgba(212,175,55,0.15)' : 'transparent',
                  color: view === 'image' ? '#D4AF37' : '#B5A99F',
                }}
              >
                Photo
              </button>
              <button
                data-testid="view-3d-btn"
                onClick={() => setView('3d')}
                className="px-5 py-2 text-xs uppercase tracking-[0.15em] transition-all duration-200 flex items-center gap-2"
                style={{
                  background: view === '3d' ? 'rgba(212,175,55,0.15)' : 'transparent',
                  color: view === '3d' ? '#D4AF37' : '#B5A99F',
                  borderLeft: '1px solid rgba(212,175,55,0.2)',
                }}
              >
                <RotateCcw size={12} /> 3D View
              </button>
            </div>

            <div className="relative" style={{ aspectRatio: '1/1', border: '1px solid rgba(212,175,55,0.1)' }}>
              {view === 'image' ? (
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              ) : (
                <ProductViewer3D category={product.category} />
              )}
              {view === '3d' && (
                <p className="absolute bottom-3 right-3 text-xs text-[#B5A99F] uppercase tracking-[0.1em]">Drag to rotate</p>
              )}
            </div>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.15 }}
            className="flex flex-col justify-center"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] mb-3">{product.category?.replace('_', ' ')}</p>
            <h1 className="font-['Cormorant_Garamond'] text-4xl sm:text-5xl font-light text-[#F5EFE6] mb-2">{product.name}</h1>
            <p className="text-base text-[#B5A99F] mb-6">{product.subtitle}</p>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-6" data-testid="product-rating">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={`star-position-${i}`} size={14} fill={i < Math.round(product.rating) ? '#D4AF37' : 'none'} className="text-[#D4AF37]" />
                ))}
              </div>
              <span className="text-sm text-[#B5A99F]">{product.rating} · {product.reviews} reviews</span>
            </div>

            {/* Price */}
            <div className="mb-6 pb-6" style={{ borderBottom: '1px solid rgba(212,175,55,0.1)' }}>
              <span data-testid="product-price" className="font-['Cormorant_Garamond'] text-4xl text-[#D4AF37]">${product.price.toFixed(2)}</span>
              <span className="ml-3 text-xs text-[#B5A99F] uppercase tracking-[0.1em]">{product.weight}</span>
            </div>

            {/* Description */}
            <p className="text-[#B5A99F] leading-relaxed mb-6 text-base">{product.description}</p>

            {/* Flavor Notes */}
            <div className="flex flex-wrap gap-2 mb-6">
              {product.flavor_notes?.map(note => (
                <span key={note} className="text-xs uppercase tracking-[0.15em] px-3 py-1.5 text-[#D4AF37]"
                  style={{ border: '1px solid rgba(212,175,55,0.3)' }}>
                  {note}
                </span>
              ))}
            </div>

            {/* Origin */}
            {product.origin && (
              <div className="mb-8 flex items-center gap-4 text-sm">
                <span className="text-[#B5A99F] uppercase tracking-[0.1em] text-xs">Origin</span>
                <span className="text-[#F5EFE6]">{product.origin}</span>
                {product.cacao_percentage > 0 && (
                  <>
                    <span className="text-[#B5A99F] opacity-30">·</span>
                    <span className="text-[#F5EFE6]">{product.cacao_percentage}% Cacao</span>
                  </>
                )}
              </div>
            )}

            {/* Qty + Add */}
            <div className="flex items-center gap-4">
              <div className="flex items-center" style={{ border: '1px solid rgba(212,175,55,0.2)' }}>
                <button data-testid="qty-decrease" onClick={() => setQty(q => Math.max(1, q - 1))}
                  className="w-12 h-12 flex items-center justify-center text-[#B5A99F] hover:text-[#D4AF37] transition-colors">
                  <Minus size={14} />
                </button>
                <span data-testid="qty-display" className="w-12 h-12 flex items-center justify-center text-[#F5EFE6] text-base">{qty}</span>
                <button data-testid="qty-increase" onClick={() => setQty(q => q + 1)}
                  className="w-12 h-12 flex items-center justify-center text-[#B5A99F] hover:text-[#D4AF37] transition-colors">
                  <Plus size={14} />
                </button>
              </div>
              <button
                data-testid="add-to-cart-button"
                onClick={handleAddToCart}
                className="flex-1 py-4 text-xs uppercase tracking-[0.2em] font-medium flex items-center justify-center gap-3 hover:bg-[#F3D060] transition-all duration-300"
                style={{ background: '#D4AF37', color: '#0F0B0A' }}
              >
                <ShoppingBag size={16} strokeWidth={1.5} />
                Add to Cart
              </button>
            </div>
          </motion.div>
        </div>

        {/* Long Description */}
        <div className="max-w-3xl mb-24 pb-24" style={{ borderBottom: '1px solid rgba(212,175,55,0.08)' }}>
          <h2 className="font-['Cormorant_Garamond'] text-3xl font-light text-[#F5EFE6] mb-6">The Story Behind</h2>
          <p className="text-[#B5A99F] leading-relaxed text-base">{product.long_description}</p>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mb-24">
            <h2 className="font-['Cormorant_Garamond'] text-3xl font-light text-[#F5EFE6] mb-10">You May Also Love</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {related.map(p => (
                <Link key={p.id} to={`/product/${p.id}`} data-testid={`related-product-${p.id}`}
                  className="group block" style={{ border: '1px solid rgba(212,175,55,0.08)' }}>
                  <div className="overflow-hidden" style={{ aspectRatio: '4/3' }}>
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-4" style={{ background: '#1A1311' }}>
                    <h3 className="font-['Cormorant_Garamond'] text-lg text-[#F5EFE6] group-hover:text-[#D4AF37] transition-colors">{p.name}</h3>
                    <p className="text-sm text-[#D4AF37] mt-1">${p.price.toFixed(2)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
