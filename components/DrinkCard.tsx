import React from 'react';
import { MenuItem } from '../types';
import { motion } from 'framer-motion';

interface DrinkCardProps {
  item: MenuItem;
  index: number;
}

export const DrinkCard: React.FC<DrinkCardProps> = ({ item, index }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group relative flex items-start gap-4 p-4 rounded-xl border border-white/5 hover:border-gold-500/30 hover:bg-white/5 transition-all duration-300"
    >
      {/* Image */}
      <div className="w-20 h-20 md:w-24 md:h-24 flex-shrink-0 rounded-lg overflow-hidden relative shadow-lg">
        <img 
          src={item.image} 
          alt={item.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
      </div>
      
      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start">
          <h4 className="font-playfair font-bold text-gold-500 text-lg md:text-xl leading-tight pr-2 group-hover:text-gold-400 transition-colors">
            {item.title}
          </h4>
          <span className="font-montserrat font-bold text-white text-lg whitespace-nowrap">
             {typeof item.price === 'number' 
                ? `R$ ${item.price.toFixed(2).replace('.', ',')}` 
                : `R$ ${item.price}`}
          </span>
        </div>
        
        {item.description && (
          <p className="text-gray-400 font-cormorant italic text-sm md:text-base mt-1 leading-snug line-clamp-2">
            {item.description}
          </p>
        )}
      </div>
    </motion.div>
  );
};