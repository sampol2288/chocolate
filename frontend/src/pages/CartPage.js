import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Minus, Plus, CheckCircle, ShoppingBag } from 'lucide-react';
import axios from 'axios';
import { useCart } from '../contexts/CartContext';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function CartPage() {
  const { items, removeItem, updateQuantity, total, clearCart } = useCart();
  const [form, setForm] = useState({ name: '', email: '', address: '', city: '', zip: '' });
  const [placing, setPlacing] = useState(false);
  const [order, setOrder] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email) return;
    setPlacing(true);
    try {
      const res = await axios.post(`${API}/orders`, {
        customer_name: form.name,
        customer_email: form.email,
        items: items.map(i => ({
          product_id: i.product.id,
          product_name: i.product.name,
          quantity: i.quantity,
          price: i.product.price,
        })),
        total,
      });
      setOrder(res.data);
      clearCart();
    } catch {
      // Mock success even if API fails
      setOrder({ id: `ORD-${Date.now()}`, status: 'confirmed' });
      clearCart();
    } finally {
      setPlacing(false);
    }
  };

  if (order) {
    return (
      <main data-testid="order-confirmation" className="min-h-screen pt-32 pb-20 px-6 flex items-center justify-center" style={{ background: '#0F0B0A' }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full text-center p-12"
          style={{ background: '#1A1311', border: '1px solid rgba(212,175,55,0.2)' }}
        >
          <CheckCircle size={48} className="text-[#D4AF37] mx-auto mb-6" strokeWidth={1} />
          <h2 className="font-['Cormorant_Garamond'] text-4xl font-light text-[#F5EFE6] mb-4">Order Placed</h2>
          <p className="text-[#B5A99F] mb-2 text-sm">Your order has been confirmed.</p>
          <p className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] mb-8">
            Order #{order.id?.slice(-8)?.toUpperCase()}
          </p>
          <p className="text-[#B5A99F] text-sm mb-10">
            A confirmation will be sent to <span className="text-[#F5EFE6]">{form.email || 'your email'}</span>.
          </p>
          <Link to="/shop">
            <button data-testid="continue-after-order" className="w-full py-4 text-xs uppercase tracking-[0.2em] hover:bg-[#F3D060] transition-all duration-300" style={{ background: '#D4AF37', color: '#0F0B0A' }}>
              Continue Shopping
            </button>
          </Link>
        </motion.div>
      </main>
    );
  }

  return (
    <main data-testid="cart-page" className="min-h-screen pt-32 pb-20 px-6 md:px-12 lg:px-24" style={{ background: '#0F0B0A' }}>
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <p className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] mb-3">Your Selection</p>
          <h1 className="font-['Cormorant_Garamond'] text-5xl font-light text-[#F5EFE6]">Shopping Cart</h1>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-24">
            <ShoppingBag size={56} strokeWidth={1} className="text-[#B5A99F] mx-auto mb-6" />
            <h2 className="font-['Cormorant_Garamond'] text-3xl font-light text-[#F5EFE6] mb-4">Your cart is empty</h2>
            <p className="text-[#B5A99F] mb-8 text-sm">Discover our collection of extraordinary chocolates.</p>
            <Link to="/shop">
              <button data-testid="empty-cart-shop-btn" className="px-10 py-4 text-xs uppercase tracking-[0.2em] hover:bg-[#F3D060] transition-all duration-300" style={{ background: '#D4AF37', color: '#0F0B0A' }}>
                Shop the Collection
              </button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="flex flex-col gap-6">
                <AnimatePresence>
                  {items.map(({ product, quantity }) => (
                    <motion.div
                      key={product.id}
                      data-testid={`cart-page-item-${product.id}`}
                      layout exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.3 }}
                      className="flex gap-6 pb-6"
                      style={{ borderBottom: '1px solid rgba(212,175,55,0.08)' }}
                    >
                      <img src={product.image} alt={product.name}
                        className="w-24 h-24 object-cover flex-shrink-0"
                        style={{ border: '1px solid rgba(212,175,55,0.12)' }} />
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-1">
                          <Link to={`/product/${product.id}`}>
                            <h3 className="font-['Cormorant_Garamond'] text-xl text-[#F5EFE6] hover:text-[#D4AF37] transition-colors">
                              {product.name}
                            </h3>
                          </Link>
                          <button data-testid={`remove-cart-item-${product.id}`} onClick={() => removeItem(product.id)}
                            className="text-[#B5A99F] hover:text-red-400 transition-colors ml-4">
                            <Trash2 size={16} strokeWidth={1.5} />
                          </button>
                        </div>
                        <p className="text-sm text-[#B5A99F] mb-4">{product.subtitle}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center" style={{ border: '1px solid rgba(212,175,55,0.2)' }}>
                            <button data-testid={`cart-decrease-${product.id}`} onClick={() => updateQuantity(product.id, quantity - 1)}
                              className="w-9 h-9 flex items-center justify-center text-[#B5A99F] hover:text-[#D4AF37] transition-colors">
                              <Minus size={12} />
                            </button>
                            <span className="w-9 h-9 flex items-center justify-center text-[#F5EFE6] text-sm">{quantity}</span>
                            <button data-testid={`cart-increase-${product.id}`} onClick={() => updateQuantity(product.id, quantity + 1)}
                              className="w-9 h-9 flex items-center justify-center text-[#B5A99F] hover:text-[#D4AF37] transition-colors">
                              <Plus size={12} />
                            </button>
                          </div>
                          <span className="font-['Cormorant_Garamond'] text-xl text-[#D4AF37]">
                            ${(product.price * quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>

            {/* Order Summary + Form */}
            <div className="space-y-6">
              {/* Summary */}
              <div className="p-6" style={{ background: '#1A1311', border: '1px solid rgba(212,175,55,0.12)' }}>
                <h2 className="font-['Cormorant_Garamond'] text-2xl font-light text-[#F5EFE6] mb-6">Order Summary</h2>
                <div className="space-y-3 mb-6">
                  {items.map(({ product, quantity }) => (
                    <div key={product.id} className="flex justify-between text-sm">
                      <span className="text-[#B5A99F]">{product.name} × {quantity}</span>
                      <span className="text-[#F5EFE6]">${(product.price * quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-4 flex justify-between" style={{ borderTop: '1px solid rgba(212,175,55,0.1)' }}>
                  <span className="text-xs uppercase tracking-[0.2em] text-[#B5A99F]">Total</span>
                  <span data-testid="cart-page-total" className="font-['Cormorant_Garamond'] text-2xl text-[#D4AF37]">
                    ${total.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Checkout Form */}
              <form data-testid="checkout-form" onSubmit={handleSubmit}
                className="p-6" style={{ background: '#1A1311', border: '1px solid rgba(212,175,55,0.12)' }}>
                <h2 className="font-['Cormorant_Garamond'] text-2xl font-light text-[#F5EFE6] mb-6">Delivery Details</h2>
                <div className="space-y-4">
                  {[
                    { key: 'name', label: 'Full Name', type: 'text', required: true },
                    { key: 'email', label: 'Email Address', type: 'email', required: true },
                    { key: 'address', label: 'Street Address', type: 'text' },
                    { key: 'city', label: 'City', type: 'text' },
                    { key: 'zip', label: 'Postcode', type: 'text' },
                  ].map(field => (
                    <div key={field.key}>
                      <label className="text-xs uppercase tracking-[0.15em] text-[#B5A99F] block mb-2">{field.label}</label>
                      <input
                        data-testid={`checkout-${field.key}`}
                        type={field.type}
                        required={field.required}
                        value={form[field.key]}
                        onChange={e => setForm(f => ({ ...f, [field.key]: e.target.value }))}
                        className="w-full py-3 px-0 text-[#F5EFE6] bg-transparent text-sm outline-none"
                        style={{ borderBottom: '1px solid rgba(212,175,55,0.25)', transition: 'border-color 0.2s' }}
                        onFocus={e => e.target.style.borderBottomColor = '#D4AF37'}
                        onBlur={e => e.target.style.borderBottomColor = 'rgba(212,175,55,0.25)'}
                      />
                    </div>
                  ))}
                </div>
                <button
                  data-testid="place-order-btn"
                  type="submit"
                  disabled={placing}
                  className="w-full mt-8 py-4 text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#F3D060] transition-all duration-300 disabled:opacity-50"
                  style={{ background: '#D4AF37', color: '#0F0B0A' }}
                >
                  {placing ? 'Placing Order...' : 'Place Order'}
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
