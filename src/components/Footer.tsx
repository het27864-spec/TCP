import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-charcoal text-ivory py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
        
        {/* Brand */}
        <div className="md:col-span-1">
          <Link to="/" className="inline-block mb-4">
            <h2 className="font-serif text-3xl font-bold text-ivory flex items-center">
              T<span className="text-gold mx-[-2px]">C</span>P
            </h2>
          </Link>
          <p className="text-ivory/70 text-sm leading-relaxed mb-6">
            Elevating women's fashion with heritage craftsmanship, offering elegant saris, chic kurtis, comfortable nightwear, and modern ladies' pants.
          </p>
        </div>

        {/* Shop */}
        <div>
          <h3 className="font-serif text-lg mb-4 text-gold">Shop</h3>
          <ul className="space-y-3 text-sm text-ivory/80">
            <li><Link to="/shop?category=Saris" className="hover:text-ivory transition-colors">Saris</Link></li>
            <li><Link to="/shop?category=Kurtis" className="hover:text-ivory transition-colors">Kurtis</Link></li>
            <li><Link to="/shop?category=Nightwear" className="hover:text-ivory transition-colors">Nightwear</Link></li>
            <li><Link to="/shop?category=Pants" className="hover:text-ivory transition-colors">Ladies' Pants</Link></li>
          </ul>
        </div>

        {/* Brand */}
        <div>
          <h3 className="font-serif text-lg mb-4 text-gold">The Brand</h3>
          <ul className="space-y-3 text-sm text-ivory/80">
            <li><Link to="/about" className="hover:text-ivory transition-colors">Our Heritage</Link></li>
            <li><Link to="/lookbook" className="hover:text-ivory transition-colors">Lookbook</Link></li>
            <li><Link to="/contact" className="hover:text-ivory transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="font-serif text-lg mb-4 text-gold">Insider Access</h3>
          <p className="text-sm text-ivory/80 mb-4">Subscribe to receive exclusive offers and early access to new collections.</p>
          <form className="flex border-b border-ivory/30 pb-2 focus-within:border-gold transition-colors">
            <input 
              type="email" 
              placeholder="Email Address" 
              className="bg-transparent border-none outline-none text-sm w-full text-ivory placeholder:text-ivory/50"
            />
            <button type="submit" className="text-sm uppercase tracking-widest hover:text-gold transition-colors">
              Join
            </button>
          </form>
        </div>

      </div>
      
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-ivory/10 flex flex-col md:flex-row justify-between items-center text-xs text-ivory/50">
        <p>&copy; {new Date().getFullYear()} The Clothing Planet. All Rights Reserved.</p>
        <div className="flex space-x-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-ivory">Privacy Policy</a>
          <a href="#" className="hover:text-ivory">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
