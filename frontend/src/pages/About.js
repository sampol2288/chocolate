import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Leaf, Award, Heart } from 'lucide-react';

const VALUES = [
  {
    icon: Leaf,
    title: 'Ethical at the Root',
    desc: 'We pay our farmers above fair-trade prices and invest in reforestation projects across Peru, Ecuador, and Ghana.',
  },
  {
    icon: Award,
    title: 'Uncompromising Craft',
    desc: 'Every bar is made by hand, in small batches, by chocolatiers who have spent years mastering their art.',
  },
  {
    icon: Heart,
    title: 'A Living Story',
    desc: 'We visit our origin farms every year. We know the families who grow our cacao. Their story is part of every bar.',
  },
];

const BENTO_ITEMS = [
  {
    title: 'The Atelier',
    subtitle: 'London, EC1A',
    desc: 'Our production kitchen in the heart of London, where every batch begins.',
    image: 'https://images.pexels.com/photos/31462802/pexels-photo-31462802.jpeg?auto=compress&cs=tinysrgb&w=700',
    span: 'md:col-span-7 md:row-span-2',
    aspectRatio: 'aspect-auto',
  },
  {
    title: 'The Farm',
    subtitle: 'Ucayali, Peru',
    desc: 'Where it all begins — 600m altitude, ancient cacao.',
    image: 'https://images.pexels.com/photos/14436361/pexels-photo-14436361.jpeg?auto=compress&cs=tinysrgb&w=500',
    span: 'md:col-span-5',
    aspectRatio: 'aspect-[4/3]',
  },
  {
    title: 'The Collection',
    subtitle: '8 Signature Creations',
    desc: 'Each chocolate tells a different story.',
    image: 'https://images.pexels.com/photos/15510969/pexels-photo-15510969.jpeg?auto=compress&cs=tinysrgb&w=500',
    span: 'md:col-span-5',
    aspectRatio: 'aspect-[4/3]',
  },
];

function BentoCard({ item, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.12 }}
      className={`relative overflow-hidden group ${item.span}`}
      style={{ border: '1px solid rgba(212,175,55,0.1)' }}
      data-testid={`bento-card-${index}`}
    >
      <div className={`relative ${item.aspectRatio} h-full min-h-[220px]`}>
        <img src={item.image} alt={item.title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(15,11,10,0.88) 0%, rgba(15,11,10,0.1) 60%)' }} />
        <div className="absolute bottom-0 left-0 p-6">
          <p className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] mb-2">{item.subtitle}</p>
          <h3 className="font-['Cormorant_Garamond'] text-2xl font-light text-[#F5EFE6] mb-1">{item.title}</h3>
          <p className="text-sm text-[#B5A99F] max-w-xs leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300">{item.desc}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function About() {
  const valuesRef = useRef(null);
  const valuesInView = useInView(valuesRef, { once: true, amount: 0.2 });

  return (
    <main data-testid="about-page">
      {/* Hero */}
      <section className="relative h-[65vh] flex items-end pb-20 overflow-hidden"
        style={{ backgroundImage: 'url(https://images.pexels.com/photos/918327/pexels-photo-918327.jpeg?auto=compress&cs=tinysrgb&w=1400)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(15,11,10,0.95) 40%, rgba(15,11,10,0.35) 100%)' }} />
        <div className="relative z-10 px-6 md:px-12 lg:px-24 max-w-7xl w-full">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
            className="text-xs uppercase tracking-[0.4em] text-[#D4AF37] mb-4">
            Our Story
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="font-['Cormorant_Garamond'] text-5xl sm:text-6xl lg:text-7xl font-light text-[#F5EFE6] leading-none">
            Made with Purpose,<br />Crafted with Love
          </motion.h1>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24" style={{ background: '#0F0B0A' }}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }} viewport={{ once: true }}
          >
            <p className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] mb-6">Who We Are</p>
            <h2 className="font-['Cormorant_Garamond'] text-4xl sm:text-5xl font-light text-[#F5EFE6] mb-6 leading-tight">
              Born from Obsession,<br />Grown from Respect
            </h2>
            <p className="text-[#B5A99F] leading-relaxed mb-5 text-base">
              Théobroma was founded in 2018 by two friends who shared an obsession: they believed that chocolate — truly extraordinary chocolate — could tell a story that spanned continents and centuries.
            </p>
            <p className="text-[#B5A99F] leading-relaxed mb-5 text-base">
              They spent three years travelling to cacao-growing regions, building relationships with farmers, learning the science of fermentation, and training under some of Europe's greatest chocolatiers.
            </p>
            <p className="text-[#B5A99F] leading-relaxed text-base">
              What emerged is not just a chocolate brand. It is a bridge — between ancient rainforests and modern kitchens, between farmers and food lovers, between history and the present moment.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }} viewport={{ once: true }}
            className="relative"
          >
            <div className="relative overflow-hidden" style={{ aspectRatio: '3/4', border: '1px solid rgba(212,175,55,0.15)' }}>
              <img src="https://images.pexels.com/photos/29483161/pexels-photo-29483161.jpeg?auto=compress&cs=tinysrgb&w=700"
                alt="Gift boxes" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -left-6 p-6 max-w-xs"
              style={{ background: '#1A1311', border: '1px solid rgba(212,175,55,0.2)' }}>
              <p className="font-['Cormorant_Garamond'] text-3xl font-light text-[#D4AF37] mb-1">2018</p>
              <p className="text-xs uppercase tracking-[0.2em] text-[#B5A99F]">Founded in London</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section ref={valuesRef} className="py-24 px-6 md:px-12 lg:px-24" style={{ background: '#0A0706' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] mb-4">What Drives Us</p>
            <h2 className="font-['Cormorant_Garamond'] text-4xl sm:text-5xl font-light text-[#F5EFE6]">Our Values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {VALUES.map((v, i) => {
              const Icon = v.icon;
              return (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={valuesInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                  data-testid={`value-card-${i + 1}`}
                  className="p-8"
                  style={{ background: '#1A1311', border: '1px solid rgba(212,175,55,0.08)' }}
                >
                  <Icon size={28} strokeWidth={1.5} className="text-[#D4AF37] mb-6" />
                  <h3 className="font-['Cormorant_Garamond'] text-2xl font-light text-[#F5EFE6] mb-4">{v.title}</h3>
                  <p className="text-[#B5A99F] leading-relaxed text-sm">{v.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bento Grid */}
      <section className="py-24 px-6 md:px-12 lg:px-24" style={{ background: '#0F0B0A' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] mb-4">In Our World</p>
            <h2 className="font-['Cormorant_Garamond'] text-4xl font-light text-[#F5EFE6]">From Farm to Atelier</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5">
            {BENTO_ITEMS.map((item, i) => <BentoCard key={item.title} item={item} index={i} />)}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 text-center" style={{ background: '#1A1311', borderTop: '1px solid rgba(212,175,55,0.08)' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }} viewport={{ once: true }}
          className="max-w-xl mx-auto"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] mb-4">Ready to Begin?</p>
          <h2 className="font-['Cormorant_Garamond'] text-4xl sm:text-5xl font-light text-[#F5EFE6] mb-8">
            Experience the Collection
          </h2>
          <Link to="/shop">
            <button data-testid="about-cta-btn" className="px-12 py-4 text-xs uppercase tracking-[0.2em] hover:bg-[#F3D060] transition-all duration-300" style={{ background: '#D4AF37', color: '#0F0B0A' }}>
              Shop Now
            </button>
          </Link>
        </motion.div>
      </section>
    </main>
  );
}
