import { motion } from 'motion/react';
import tailoringCraft from '@/assets/images/tailoring_craft.jpg';

export function About() {
  return (
    <div className="min-h-screen bg-ivory pt-32 pb-24">
      {/* Hero */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto mb-24">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-4xl md:text-6xl text-charcoal mb-6 leading-tight"
          >
            A Legacy of <br/><span className="text-gold italic">Elegance</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-charcoal/70"
          >
            For over two decades, The Clothing Planet has been redefining women's fashion by blending traditional craftsmanship with contemporary aesthetics.
          </motion.p>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="aspect-video w-full overflow-hidden bg-gray-200"
        >
          <img 
            src={tailoringCraft} 
            alt="Tailoring craftsmanship" 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </section>

      {/* Story Sections */}
      <section className="px-6 md:px-12 max-w-5xl mx-auto space-y-24">
        
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="md:w-1/2">
            <h2 className="font-serif text-3xl mb-4 text-charcoal">The Origin</h2>
            <p className="text-charcoal/70 leading-relaxed">
              It started with a simple belief: every woman deserves to feel extraordinary. Our founders, rooted in the rich textile heritage of artisans, set out to curate collections that celebrate femininity, grace, and confidence.
            </p>
          </div>
          <div className="md:w-1/2 aspect-square bg-gray-100 p-4">
            <img 
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&auto=format&fit=crop" 
              alt="Vintage fashion sketches" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </div>

        <div className="flex flex-col md:flex-row-reverse gap-12 items-center">
          <div className="md:w-1/2">
            <h2 className="font-serif text-3xl mb-4 text-charcoal">Master Craftsmanship</h2>
            <p className="text-charcoal/70 leading-relaxed">
              We source only the finest fabrics—from pure Banarasi silks to breathable Egyptian cottons. Our master tailors ensure that every stitch, every seam, and every drape is executed with mathematical precision and artistic flair.
            </p>
          </div>
          <div className="md:w-1/2 aspect-[4/3] bg-gray-100 p-4">
            <img 
              src="https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&auto=format&fit=crop" 
              alt="Fabric texture" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>

      </section>
    </div>
  );
}
