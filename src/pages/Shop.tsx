import { ProductCard } from "@/components/ProductCard";
import { products } from "@/data/products";
import { motion } from "motion/react";
import { useSearchParams } from "react-router-dom";
import { useState, useMemo, useEffect } from "react";
import { Filter } from "lucide-react";

const CATEGORIES = ["All", "Saris", "Kurtis", "Nightwear", "Pants"];

export function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";
  
  const [activeCategory, setActiveCategory] = useState(initialCategory);

  useEffect(() => {
    const category = searchParams.get("category");
    if (category) {
      setActiveCategory(category);
    } else {
      setActiveCategory("All");
    }
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    if (activeCategory === "All") return products;
    return products.filter(p => p.category.toLowerCase().includes(activeCategory.toLowerCase()));
  }, [activeCategory]);

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 md:px-12 bg-ivory">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-4xl md:text-5xl text-charcoal mb-4"
          >
            The Collection
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-charcoal/60 max-w-2xl mx-auto"
          >
            Discover our complete range of meticulously crafted garments, designed to elevate your everyday elegance.
          </motion.p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Product Grid */}
          <div className="flex-1">
            <div className="flex justify-between items-center mb-8 text-sm text-charcoal/60">
              <p>Showing {filteredProducts.length} Results</p>
              <select className="bg-transparent border-none outline-none text-charcoal cursor-pointer font-medium uppercase tracking-wider text-xs">
                <option>Sort By: Featured</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Newest Arrivals</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
              {filteredProducts.map((product, idx) => (
                <ProductCard key={product.id} product={product} index={idx} />
              ))}
            </div>
            
            {filteredProducts.length === 0 && (
              <div className="text-center py-24 text-charcoal/50">
                <p>No products found for this category.</p>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
