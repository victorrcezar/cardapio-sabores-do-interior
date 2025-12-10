import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';

interface FloatingNavProps {
  onAction: () => void;
}

export const FloatingNav: React.FC<FloatingNavProps> = ({ onAction }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 0.8, pointerEvents: visible ? 'auto' : 'none' }}
        exit={{ opacity: 0, scale: 0.8 }}
        className="fixed bottom-6 right-6 z-40"
      >
        <motion.button 
          onClick={onAction}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-coffee-800 text-gold-500 p-4 rounded-full shadow-2xl border border-gold-500/30 hover:bg-gold-500 hover:text-coffee-900 transition-all duration-300 group flex items-center gap-2"
        >
          <div className="relative">
             <ShoppingBag size={24} />
             <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-coffee-800 rounded-full"></span>
          </div>
          <span className="font-montserrat font-bold text-xs uppercase tracking-widest hidden group-hover:block whitespace-nowrap overflow-hidden">
            Fazer Pedido
          </span>
        </motion.button>
      </motion.div>
    </AnimatePresence>
  );
};