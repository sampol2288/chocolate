import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer
      data-testid="site-footer"
      className="py-16 px-6 md:px-12 lg:px-24 mt-0"
      style={{ background: '#0A0706', borderTop: '1px solid rgba(212,175,55,0.1)' }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="font-['Cormorant_Garamond'] text-2xl tracking-[0.25em] text-[#D4AF37] mb-4">
              THÉOBROMA
            </div>
            <p className="text-sm text-[#B5A99F] leading-relaxed max-w-xs">
              Food of the Gods, crafted for those who seek the extraordinary. Every bar is a story; every truffle, a universe of flavour.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] mb-5">Explore</div>
            <div className="flex flex-col gap-3">
              {[['/', 'Home'], ['/story', 'Our Story'], ['/shop', 'Shop'], ['/about', 'About']].map(([href, label]) => (
                <Link key={href} to={href} data-testid={`footer-link-${label.toLowerCase().replace(' ', '-')}`}
                  className="text-sm text-[#B5A99F] hover:text-[#D4AF37] transition-colors duration-300">
                  {label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] mb-5">Contact</div>
            <div className="flex flex-col gap-3 text-sm text-[#B5A99F]">
              <span>hello@theobroma.co</span>
              <span>+1 (555) 000-1234</span>
              <span>The Chocolate Quarter<br />London, EC1A 1BB</span>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: '1px solid rgba(212,175,55,0.08)' }}>
          <p className="text-xs text-[#B5A99F]" style={{ letterSpacing: '0.1em' }}>
            © 2026 THÉOBROMA. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8">
            {['Privacy Policy', 'Terms', 'Shipping'].map(t => (
              <span key={t} className="text-xs text-[#B5A99F] hover:text-[#D4AF37] cursor-pointer transition-colors"
                style={{ letterSpacing: '0.1em' }}>{t}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
