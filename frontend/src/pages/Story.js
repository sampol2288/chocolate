import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';

const CHAPTERS = [
  {
    num: '01',
    title: 'The Ancient Origins',
    subtitle: '3,000 Years of Cacao',
    body: `Long before chocolate existed in any form we recognize today, the cacao tree — Theobroma cacao, "food of the gods" — grew wild in the Amazon basin. The Olmec, Maya, and Aztec civilizations revered it. They drank it bitter, spiced with chilli, in ceremonies that bound earth to sky. They paid debts with cacao beans. They gave it to warriors and gods alike.\n\nIt was never just food. It was medicine, currency, and sacred offering.`,
    image: 'https://images.pexels.com/photos/14436361/pexels-photo-14436361.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Cacao pods on tree',
    accent: 'Origin Story',
  },
  {
    num: '02',
    title: 'The Sacred Harvest',
    subtitle: 'Hand-Picked at Peak Ripeness',
    body: `Our cacao farmers have known these trees their whole lives. Every cacao pod is harvested by hand, at the exact moment of peak ripeness — a skill passed from parent to child across generations. The machete swings once, cleanly, and the pod falls into waiting hands.\n\nInside each yellow or scarlet pod, the precious cacao seeds nestle in sweet white pulp. This pulp is the first flavour — floral, acidic, alive.`,
    image: 'https://images.pexels.com/photos/31462802/pexels-photo-31462802.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Chocolate dripping',
    accent: 'Farm to Hand',
  },
  {
    num: '03',
    title: 'The Transformation',
    subtitle: 'Fermentation & The Maillard Miracle',
    body: `Freshly harvested cacao beans spend five to seven days fermenting in wooden boxes under banana leaves. This is where the real alchemy begins. Yeasts and bacteria transform sugars into acids, and those acids work on the bean's proteins to create the complex flavour precursors unique to each origin.\n\nThen comes roasting — slow, low, and careful. The Maillard reaction develops hundreds of aromatic compounds. The chocolate notes we know begin to emerge here, in the heat.`,
    image: 'https://images.pexels.com/photos/65882/chocolate-dark-coffee-confiserie-65882.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Chocolate bars',
    accent: 'The Alchemy',
  },
  {
    num: '04',
    title: 'The Crafting',
    subtitle: '72 Hours of Stone Grinding',
    body: `After roasting, the beans are cracked and winnowed — the husks blown away to reveal the nibs. Those nibs enter our stone-grinding melangers, where they are slowly crushed for up to 72 hours until they become liquid. Cane sugar is added. Vanilla. Nothing more.\n\nTempering is the final act — heating and cooling the liquid chocolate to precise temperatures to align its crystals perfectly. The result: a snap, a gloss, and a texture that melts exactly as it should.`,
    image: 'https://images.pexels.com/photos/15510969/pexels-photo-15510969.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Truffles',
    accent: 'Pure Craft',
  },
];

function Chapter({ chapter, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });
  const isEven = index % 2 === 0;

  return (
    <section
      ref={ref}
      data-testid={`story-chapter-${index + 1}`}
      className="py-20 md:py-28 px-6 md:px-12 lg:px-24"
      style={{ background: index % 2 === 0 ? '#0F0B0A' : '#0A0706' }}
    >
      <div className="max-w-7xl mx-auto">
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${!isEven ? 'lg:grid-flow-col-dense' : ''}`}>
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: isEven ? -50 : 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9 }}
            className={isEven ? '' : 'lg:col-start-2'}
          >
            <div className="relative overflow-hidden" style={{ aspectRatio: '3/4' }}>
              <img src={chapter.image} alt={chapter.alt} className="w-full h-full object-cover" />
              <div className="absolute inset-0" style={{ border: '1px solid rgba(212,175,55,0.15)' }} />
              <div className="absolute top-6 left-6 px-4 py-2 text-xs uppercase tracking-[0.2em] text-[#D4AF37]"
                style={{ background: 'rgba(15,11,10,0.8)', border: '1px solid rgba(212,175,55,0.3)' }}>
                {chapter.accent}
              </div>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2 }}
            className={`flex flex-col justify-center ${!isEven ? 'lg:col-start-1 lg:row-start-1' : ''}`}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="font-['Cormorant_Garamond'] text-6xl font-light text-[#D4AF37] opacity-25">{chapter.num}</span>
              <div className="flex-1 h-px" style={{ background: 'rgba(212,175,55,0.2)' }} />
            </div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] mb-3">{chapter.subtitle}</p>
            <h2 className="font-['Cormorant_Garamond'] text-3xl sm:text-4xl lg:text-5xl font-light text-[#F5EFE6] mb-6 leading-tight">
              {chapter.title}
            </h2>
            {chapter.body.split('\n\n').map((para, i) => (
              <p key={`${chapter.num}-para-${i}`} className="text-[#B5A99F] leading-relaxed mb-4 text-base">{para}</p>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function Story() {
  return (
    <main data-testid="story-page">
      {/* Hero */}
      <section
        className="relative h-[70vh] flex items-end pb-20 overflow-hidden"
        style={{
          backgroundImage: `url(https://images.pexels.com/photos/14436361/pexels-photo-14436361.jpeg?auto=compress&cs=tinysrgb&w=1400)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(15,11,10,0.95) 30%, rgba(15,11,10,0.4) 100%)' }} />
        <div className="relative z-10 px-6 md:px-12 lg:px-24 max-w-7xl w-full">
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-xs uppercase tracking-[0.4em] text-[#D4AF37] mb-4"
          >
            The Chocolate Story
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="font-['Cormorant_Garamond'] text-5xl sm:text-6xl lg:text-7xl font-light text-[#F5EFE6] leading-none"
          >
            From Ancient<br />Forest to Your<br />Lips
          </motion.h1>
        </div>
      </section>

      {/* Intro */}
      <section className="py-20 px-6 md:px-12 lg:px-24 text-center" style={{ background: '#1A1311', borderBottom: '1px solid rgba(212,175,55,0.08)' }}>
        <div className="max-w-3xl mx-auto">
          <p className="font-['Cormorant_Garamond'] text-xl sm:text-2xl lg:text-3xl font-light italic text-[#F5EFE6] leading-relaxed">
            "Chocolate is a journey. It begins with a wild tree in the Amazon, passes through the hands of farmers and artisans, and arrives at you — carrying three thousand years of human story in every bite."
          </p>
        </div>
      </section>

      {/* Chapters */}
      {CHAPTERS.map((chapter, i) => (
        <Chapter key={chapter.num} chapter={chapter} index={i} />
      ))}

      {/* Call to Action */}
      <section className="py-24 px-6 text-center" style={{ background: '#1A1311', borderTop: '1px solid rgba(212,175,55,0.1)' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }} viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] mb-4">Experience It</p>
          <h2 className="font-['Cormorant_Garamond'] text-4xl sm:text-5xl font-light text-[#F5EFE6] mb-8">
            Now Taste the Story
          </h2>
          <Link to="/shop">
            <button data-testid="story-cta-btn" className="px-12 py-4 text-xs uppercase tracking-[0.2em] hover:bg-[#F3D060] transition-all duration-300" style={{ background: '#D4AF37', color: '#0F0B0A' }}>
              Shop the Collection
            </button>
          </Link>
        </motion.div>
      </section>
    </main>
  );
}
