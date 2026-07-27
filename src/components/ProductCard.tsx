import { Product } from "@/data/products";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Button } from "./ui/Button";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group flex flex-col"
    >
      <Link to={`/product/${product.id}`} className="relative block overflow-hidden bg-gray-100 aspect-[3/4] mb-4">
        {/* Primary Image */}
        <img 
          src={product.images[0]} 
          alt={product.name} 
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-top transition-opacity duration-700 group-hover:opacity-0"
        />
        {/* Hover/Secondary Image */}
        <img 
          src={product.images[1]} 
          alt={`${product.name} alternate view`} 
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-top opacity-0 transition-opacity duration-700 group-hover:opacity-100 scale-105 group-hover:scale-100 transition-transform"
        />
        
        {/* Quick Add Button */}
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 ease-out">
          <Button variant="secondary" className="w-full bg-ivory text-charcoal hover:bg-gold hover:text-white border border-transparent hover:border-gold">
            Quick View
          </Button>
        </div>
      </Link>
      
      <div className="flex flex-col space-y-1 text-center">
        <p className="text-xs uppercase tracking-widest text-charcoal/50">{product.category}</p>
        <Link to={`/product/${product.id}`}>
          <h3 className="font-serif text-lg text-charcoal hover:text-gold transition-colors line-clamp-1">{product.name}</h3>
        </Link>
        <p className="font-sans text-sm font-medium text-charcoal">₹{product.price.toFixed(2)}</p>
      </div>
    </motion.div>
  );
}
