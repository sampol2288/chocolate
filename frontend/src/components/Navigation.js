import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../contexts/CartContext';

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/story', label: 'Our Story' },
  { href: '/shop', label: 'Shop' },
  { href: '/about', label: 'About' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { itemCount, setIsCartOpen } = useCart();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, [setScrolled]);

  useEffect(() => { setMenuOpen(false); }, [location, setMenuOpen]);

  return (
    <nav
      data-testid="main-navigation"
      className="fixed top-0 w-full z-50 transition-all duration-500"
      style={{
        background: scrolled ? 'rgba(15,11,10,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(212,175,55,0.1)' : 'none',
      }}
    >
      <div className="flex items-center justify-between px-6 md:px-12 lg:px-24 h-20">
        {/* Logo */}
        <Link to="/" data-testid="nav-logo" className="font-['Cormorant_Garamond'] text-2xl tracking-[0.25em] text-[#D4AF37] hover:text-[#F3D060] transition-colors duration-300">
          THÉOBROMA
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {LINKS.map(link => (
            <Link
              key={link.href}
              to={link.href}
              data-testid={`nav-link-${link.label.toLowerCase().replace(' ', '-')}`}
              className="text-xs uppercase tracking-[0.2em] font-['Outfit'] transition-colors duration-300"
              style={{ color: location.pathname === link.href ? '#D4AF37' : '#B5A99F' }}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Cart + Mobile Menu */}
        <div className="flex items-center gap-6">
          <button
            data-testid="cart-icon-button"
            onClick={() => setIsCartOpen(true)}
            className="relative text-[#B5A99F] hover:text-[#D4AF37] transition-colors duration-300"
            aria-label="Open cart"
          >
            <ShoppingBag size={22} strokeWidth={1.5} />
            {itemCount > 0 && (
              <span
                data-testid="cart-item-count"
                className="absolute -top-2 -right-2 w-5 h-5 rounded-full text-[10px] flex items-center justify-center font-semibold"
                style={{ background: '#D4AF37', color: '#0F0B0A' }}
              >
                {itemCount}
              </span>
            )}
          </button>

          <button
            data-testid="mobile-menu-button"
            className="md:hidden text-[#B5A99F] hover:text-[#D4AF37] transition-colors"
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden"
            style={{ background: 'rgba(15,11,10,0.98)', borderBottom: '1px solid rgba(212,175,55,0.1)' }}
          >
            <div className="flex flex-col py-6 px-6 gap-6">
              {LINKS.map(link => (
                <Link key={link.href} to={link.href}
                  data-testid={`mobile-nav-${link.label.toLowerCase().replace(' ', '-')}`}
                  className="text-sm uppercase tracking-[0.2em] text-[#B5A99F] hover:text-[#D4AF37] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
