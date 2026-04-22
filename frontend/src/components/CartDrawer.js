import { Link } from 'react-router-dom';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from './ui/sheet';
import { useCart } from '../contexts/CartContext';

export default function CartDrawer() {
  const { items, isCartOpen, setIsCartOpen, removeItem, updateQuantity, total } = useCart();

  return (
    <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
      <SheetContent
        data-testid="cart-drawer"
        side="right"
        className="w-full sm:w-[420px] flex flex-col p-0"
        style={{ background: '#1A1311', border: '1px solid rgba(212,175,55,0.15)' }}
      >
        <SheetHeader className="px-6 pt-6 pb-4" style={{ borderBottom: '1px solid rgba(212,175,55,0.1)' }}>
          <SheetTitle className="font-['Cormorant_Garamond'] text-2xl font-light text-[#F5EFE6] flex items-center gap-3">
            <ShoppingBag size={20} strokeWidth={1.5} className="text-[#D4AF37]" />
            Your Selection
          </SheetTitle>
        </SheetHeader>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <ShoppingBag size={48} strokeWidth={1} className="text-[#B5A99F]" />
              <p className="text-[#B5A99F] text-sm" style={{ letterSpacing: '0.1em' }}>Your cart is empty</p>
              <button
                data-testid="continue-shopping-btn"
                onClick={() => setIsCartOpen(false)}
                className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] hover:text-[#F3D060] transition-colors mt-2"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-5">
              {items.map(({ product, quantity }) => (
                <div key={product.id} data-testid={`cart-item-${product.id}`}
                  className="flex gap-4 pb-5" style={{ borderBottom: '1px solid rgba(212,175,55,0.08)' }}>
                  <img src={product.image} alt={product.name}
                    className="w-16 h-16 object-cover flex-shrink-0"
                    style={{ border: '1px solid rgba(212,175,55,0.15)' }} />
                  <div className="flex-1 min-w-0">
                    <p className="font-['Cormorant_Garamond'] text-[#F5EFE6] font-normal text-base leading-tight mb-1">{product.name}</p>
                    <p className="text-xs text-[#B5A99F] mb-3">{product.weight}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <button
                          data-testid={`decrease-qty-${product.id}`}
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          className="w-7 h-7 flex items-center justify-center text-[#B5A99F] hover:text-[#D4AF37] transition-colors"
                          style={{ border: '1px solid rgba(212,175,55,0.2)' }}
                        >
                          <Minus size={12} />
                        </button>
                        <span data-testid={`qty-${product.id}`} className="text-sm text-[#F5EFE6] w-6 text-center">{quantity}</span>
                        <button
                          data-testid={`increase-qty-${product.id}`}
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          className="w-7 h-7 flex items-center justify-center text-[#B5A99F] hover:text-[#D4AF37] transition-colors"
                          style={{ border: '1px solid rgba(212,175,55,0.2)' }}
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-medium text-[#D4AF37]">
                          ${(product.price * quantity).toFixed(2)}
                        </span>
                        <button
                          data-testid={`remove-item-${product.id}`}
                          onClick={() => removeItem(product.id)}
                          className="text-[#B5A99F] hover:text-red-400 transition-colors"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-6 py-6" style={{ borderTop: '1px solid rgba(212,175,55,0.1)' }}>
            <div className="flex items-center justify-between mb-5">
              <span className="text-xs uppercase tracking-[0.15em] text-[#B5A99F]">Total</span>
              <span data-testid="cart-total" className="font-['Cormorant_Garamond'] text-2xl text-[#D4AF37]">
                ${total.toFixed(2)}
              </span>
            </div>
            <Link to="/cart" onClick={() => setIsCartOpen(false)}>
              <button
                data-testid="checkout-button"
                className="w-full py-4 text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 hover:bg-[#F3D060]"
                style={{ background: '#D4AF37', color: '#0F0B0A' }}
              >
                Proceed to Checkout
              </button>
            </Link>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
