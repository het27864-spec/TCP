import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

import midnightSari from '@/assets/images/midnight_sari.jpg';
import kurtiFloral from '@/assets/images/kurti_floral.jpg';
import nightwear from '@/assets/images/nightwear.jpg';
import pants from '@/assets/images/pants.jpg';
import rubySari from '@/assets/images/ruby_sari.jpg';

const lookbookImages = [
  { id: 1, src: midnightSari, span: "row-span-2 col-span-1", title: "Evening Elegance" },
  { id: 2, src: midnightSari, span: "row-span-1 col-span-1", title: "Silk Drapes" },
  { id: 3, src: kurtiFloral, span: "row-span-2 col-span-2", title: "Summer Ivory" },
  { id: 4, src: pants, span: "row-span-1 col-span-1", title: "Office Chic" },
  { id: 5, src: rubySari, span: "row-span-2 col-span-1", title: "Ruby Festive" },
  { id: 6, src: nightwear, span: "row-span-1 col-span-2", title: "Satin Dreams" },
];

export function Lookbook() {
  return (
    <div className="min-h-screen bg-ivory pt-32 pb-24 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-4xl md:text-5xl text-charcoal mb-4"
          >
            Inspiration & Style
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-charcoal/60 max-w-xl mx-auto text-sm uppercase tracking-widest"
          >
            Curated looks for every occasion
          </motion.p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[250px] gap-4 md:gap-6">
          {lookbookImages.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className={`relative group overflow-hidden bg-gray-100 ${item.span}`}
            >
              <img 
                src={item.src} 
                alt={item.title} 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top transition-transform duration-1000 group-hover:scale-105"
              />
              <Link 
                to="/shop" 
                className="absolute inset-0 bg-charcoal/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-[2px]"
              >
                <div className="text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="font-serif text-2xl text-ivory mb-2">{item.title}</h3>
                  <span className="text-xs uppercase tracking-widest text-gold hover:text-white transition-colors">Shop the Look</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
