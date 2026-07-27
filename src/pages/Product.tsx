import { useParams, Link } from "react-router-dom";
import { products } from "@/data/products";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/Button";
import { ChevronRight, Heart, Share2, Ruler, Truck } from "lucide-react";

export function ProductDetails() {
  const { id } = useParams();
  const product = products.find(p => p.id === id);
  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-ivory pt-32">
        <h2 className="font-serif text-3xl mb-4">Product Not Found</h2>
        <Link to="/shop"><Button>Back to Shop</Button></Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 md:px-12 bg-ivory">
      <div className="max-w-7xl mx-auto">
        
        {/* Breadcrumbs */}
        <div className="flex items-center space-x-2 text-xs uppercase tracking-widest text-charcoal/50 mb-8">
          <Link to="/" className="hover:text-charcoal transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link to={`/shop?category=${product.category}`} className="hover:text-charcoal transition-colors">{product.category}</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-charcoal truncate">{product.name}</span>
        </div>

        <div className="flex flex-col md:flex-row gap-12 lg:gap-24">
          
          {/* Image Gallery */}
          <div className="md:w-1/2 flex flex-col-reverse md:flex-row gap-4">
            <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-visible">
              {product.images.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`relative w-20 h-24 flex-shrink-0 border transition-colors ${activeImage === idx ? 'border-gold' : 'border-transparent'}`}
                >
                  <img src={img} alt={`Thumbnail ${idx}`} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
            <div className="flex-1 relative aspect-[3/4] bg-gray-100 overflow-hidden group">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  src={product.images[activeImage]}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover origin-center transition-transform duration-500 ease-out group-hover:scale-150 cursor-zoom-in"
                />
              </AnimatePresence>
            </div>
          </div>

          {/* Product Info */}
          <div className="md:w-1/2 flex flex-col">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="font-serif text-3xl md:text-4xl text-charcoal mb-2">{product.name}</h1>
              <p className="text-xl font-medium text-charcoal mb-6">₹{product.price.toFixed(2)}</p>
              
              <div className="w-full h-[1px] bg-charcoal/10 mb-6"></div>
              
              <p className="text-charcoal/70 leading-relaxed mb-8">{product.description}</p>
              
              {/* Size Selector */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm font-semibold uppercase tracking-widest text-charcoal">Select Size</span>
                  <button className="text-xs text-charcoal/60 flex items-center hover:text-gold transition-colors">
                    <Ruler className="w-3 h-3 mr-1" /> Size Guide
                  </button>
                </div>
                <div className="flex flex-wrap gap-3">
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-6 py-3 border text-sm transition-all ${
                        selectedSize === size 
                          ? 'border-gold bg-gold text-white' 
                          : 'border-charcoal/20 text-charcoal hover:border-charcoal'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-4 mb-12">
                <Button className="flex-1">Add to Cart</Button>
                <Button variant="outline" className="px-4">
                  <Heart className="w-5 h-5" />
                </Button>
              </div>
              
              {/* Accordion Details (Simulated) */}
              <div className="space-y-4 border-t border-charcoal/10 pt-8">
                <div className="flex items-start">
                  <span className="font-semibold w-32 text-sm text-charcoal">Fabric</span>
                  <span className="text-sm text-charcoal/70">{product.fabric}</span>
                </div>
                <div className="flex items-start">
                  <span className="font-semibold w-32 text-sm text-charcoal">Care</span>
                  <span className="text-sm text-charcoal/70">Dry clean only. Do not bleach.</span>
                </div>
                <div className="flex items-start mt-4 pt-4 border-t border-charcoal/5">
                  <Truck className="w-5 h-5 mr-3 text-charcoal/60" />
                  <span className="text-sm text-charcoal/70">Free shipping on orders over ₹200. Express delivery available at checkout.</span>
                </div>
              </div>

            </motion.div>
          </div>
        </div>

      </div>
    </div>
  );
}
