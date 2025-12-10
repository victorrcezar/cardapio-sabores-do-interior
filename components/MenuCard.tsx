import React from 'react';
import { motion } from 'framer-motion';
import { MenuItem } from '../types';

interface MenuCardProps {
  item: MenuItem;
  index?: number;
}

export const MenuCard: React.FC<MenuCardProps> = ({ item, index = 0 }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group relative flex items-baseline justify-between py-4 border-b border-coffee-800/10 hover:border-gold-500/50 transition-colors duration-300"
    >
      <div className="flex-1 pr-4 md:pr-12">
        <div className="flex items-baseline gap-2">
            <h3 className="text-lg md:text-xl font-playfair font-bold text-coffee-800 group-hover:text-gold-600 transition-colors duration-300">
                {item.title}
            </h3>
        </div>
        
        {item.description && (
          <p className="text-coffee-700/60 font-cormorant text-lg italic mt-1 leading-relaxed">
            {item.description}
          </p>
        )}
      </div>

      <div className="flex flex-col items-end gap-1 flex-shrink-0">
        <span className="font-montserrat font-semibold text-coffee-900 text-lg">
           {typeof item.price === 'number' 
              ? `R$ ${item.price.toFixed(2).replace('.', ',')}` 
              : `R$ ${item.price}`}
        </span>
      </div>
    </motion.div>
  );
};