import { Button } from '@/components/ui/Button';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { products } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';

import kurtiFloral from '@/assets/images/kurti_floral.jpg';
import nightwear from '@/assets/images/nightwear.jpg';
import pants from '@/assets/images/pants.jpg';

export function Home() {
  const bestsellers = products.filter(p => p.isBestseller).slice(0, 4);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] w-full overflow-hidden flex items-center justify-center text-ivory">
        <motion.div 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0 w-full h-full"
        >
          <img 
            src="https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=2000&auto=format&fit=crop" 
            alt="Hero Fashion" 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-charcoal/30"></div>
        </motion.div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl mb-6 font-medium leading-tight"
          >
            Timeless Elegance,<br/> Modern Heritage.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl font-light mb-10 max-w-2xl tracking-wide"
          >
            Discover the new collection of luxurious saris, chic kurtis, and sophisticated essentials crafted for the modern woman.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Link to="/shop">
              <Button variant="secondary" size="lg" className="px-12 text-sm tracking-[0.2em]">
                Shop The Collection
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Brand Story Snippet */}
      <section className="py-24 px-6 md:px-12 bg-ivory">
        <div className="max-w-4xl mx-auto text-center">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-gold uppercase tracking-widest text-sm font-semibold mb-6"
          >
            Our Heritage
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-3xl md:text-4xl text-charcoal leading-snug"
          >
            Decades of craftsmanship woven into every thread. We believe luxury is found in the details—from the finest silks to the perfect drape.
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-10"
          >
            <Link to="/about" className="inline-flex items-center text-sm uppercase tracking-widest text-charcoal hover:text-gold transition-colors font-medium relative group">
              Read Our Story
              <span className="absolute -bottom-1 left-0 w-full h-[1px] bg-charcoal group-hover:bg-gold transition-colors"></span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 px-6 md:px-12">
        <div className="max-w-screen-2xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <CategoryTile title="Saris" image="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&auto=format&fit=crop&q=80" />
          <CategoryTile title="Kurtis" image={kurtiFloral} />
          <CategoryTile title="Nightwear" image={nightwear} />
          <CategoryTile title="Ladies' Pants" image={pants} />
          
        </div>
      </section>

      {/* Bestsellers */}
      <section className="py-24 px-6 md:px-12 bg-champagne/20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl text-charcoal mb-4">Trending Now</h2>
              <p className="text-charcoal/60 max-w-md text-sm">Explore the most coveted pieces of the season, loved by our community.</p>
            </div>
            <Link to="/shop" className="hidden md:inline-flex mt-6 md:mt-0 items-center text-sm uppercase tracking-widest text-charcoal hover:text-gold transition-colors font-medium border-b border-charcoal hover:border-gold pb-1">
              View All
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {bestsellers.map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>
          
          <div className="mt-12 text-center md:hidden">
            <Link to="/shop">
              <Button variant="outline" className="w-full">Shop All Bestsellers</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function CategoryTile({ title, image }: { title: string, image: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
    >
      <Link to={`/shop?category=${title}`} className="group relative block aspect-[3/4] overflow-hidden bg-gray-100">
        <img 
          src={image} 
          alt={title} 
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-top transition-transform duration-1000 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-charcoal/20 group-hover:bg-charcoal/40 transition-colors duration-500"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <h3 className="font-serif text-3xl text-ivory drop-shadow-md">{title}</h3>
        </div>
      </Link>
    </motion.div>
  );
}
