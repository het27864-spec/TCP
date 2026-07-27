import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { ShoppingBag, Search, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out px-6 md:px-12 py-4 flex items-center justify-between",
          isScrolled ? "bg-ivory/90 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"
        )}
      >
        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-charcoal hover:text-gold transition-colors" onClick={() => setMobileMenuOpen(true)}>
          <Menu className="w-6 h-6" />
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex flex-1 items-center space-x-8 text-sm uppercase tracking-widest font-medium">
          <Link to="/shop" className="text-charcoal hover:text-gold transition-colors relative group">
            Shop
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full"></span>
          </Link>
          <Link to="/about" className="text-charcoal hover:text-gold transition-colors relative group">
            Heritage
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full"></span>
          </Link>
        </nav>

        {/* Brand Logo */}
        <Link to="/" className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center">
          <div className="flex flex-col items-center">
            <h1 className="font-serif text-2xl md:text-3xl tracking-tight text-charcoal flex items-center font-bold">
              T<span className="text-gold mx-[-2px]">C</span>P
            </h1>
            <span className="text-[9px] uppercase tracking-[0.2em] text-charcoal/70 mt-1 hidden md:block">The Clothing Planet</span>
          </div>
        </Link>

        {/* Right Actions */}
        <div className="flex flex-1 justify-end items-center space-x-4 md:space-x-6 text-sm uppercase tracking-widest font-medium">
          <div className="hidden md:flex items-center space-x-8 mr-2 lg:mr-4">
            <Link to="/lookbook" className="text-charcoal hover:text-gold transition-colors relative group">
              Lookbook
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link to="/contact" className="text-charcoal hover:text-gold transition-colors relative group">
              Contact
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </div>
          <button className="text-charcoal hover:text-gold transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <button className="text-charcoal hover:text-gold transition-colors relative">
            <ShoppingBag className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 bg-gold text-white text-[9px] w-3.5 h-3.5 flex items-center justify-center rounded-full">
              0
            </span>
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] bg-ivory/95 backdrop-blur-sm flex flex-col justify-center items-center"
        >
          <button 
            onClick={() => setMobileMenuOpen(false)}
            className="absolute top-6 left-6 text-charcoal hover:text-gold"
          >
            <X className="w-8 h-8" />
          </button>
          
          <nav className="flex flex-col items-center space-y-8 text-2xl font-serif">
            <Link to="/" onClick={() => setMobileMenuOpen(false)} className="hover:text-gold transition-colors">Home</Link>
            <Link to="/shop" onClick={() => setMobileMenuOpen(false)} className="hover:text-gold transition-colors">Shop</Link>
            <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="hover:text-gold transition-colors">Heritage</Link>
            <Link to="/lookbook" onClick={() => setMobileMenuOpen(false)} className="hover:text-gold transition-colors">Lookbook</Link>
            <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="hover:text-gold transition-colors">Contact</Link>
          </nav>
        </motion.div>
      )}
    </>
  );
}
