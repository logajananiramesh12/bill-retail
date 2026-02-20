import { motion } from 'motion/react';
import { Plus } from 'lucide-react';
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAdd: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAdd }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all border border-gray-100 group"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          {product.tags.split(',').map(tag => (
            <span key={tag} className="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-medium text-emerald-800 rounded-lg shadow-sm">
              {tag}
            </span>
          ))}
        </div>
      </div>
      
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="font-semibold text-gray-900 line-clamp-1">{product.name}</h3>
            <p className="text-sm text-gray-500">{product.category}</p>
          </div>
          <span className="font-bold text-lg text-emerald-700">₹{product.price}</span>
        </div>
        
        <button 
          onClick={() => onAdd(product)}
          className="w-full mt-3 py-2.5 bg-gray-50 hover:bg-emerald-50 text-emerald-800 font-medium rounded-xl flex items-center justify-center gap-2 transition-colors group-hover:bg-emerald-900 group-hover:text-white"
        >
          <Plus className="w-4 h-4" />
          Add to Cart
        </button>
      </div>
    </motion.div>
  );
}
