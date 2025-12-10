import React, { useState, useEffect } from 'react';
import { Hero } from './components/Hero';
import { SectionTitle } from './components/SectionTitle';
import { MenuCard } from './components/MenuCard';
import { SpecialCard } from './components/SpecialCard';
import { DrinkCard } from './components/DrinkCard';
import { Footer } from './components/Footer';
import { StickyNavbar } from './components/StickyNavbar';
import { ParallaxSection } from './components/ParallaxSection';
import { BottomNav } from './components/BottomNav';
import { MENU_ITEMS } from './constants';
import { motion } from 'framer-motion';
import { 
  MenuCardSkeleton, 
  ChapaCardSkeleton, 
  SpecialCardSkeleton, 
  DrinkCardSkeleton, 
  DessertCardSkeleton 
} from './components/Skeletons';

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate data fetching delay
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-sepia-100 font-montserrat pb-32">
      <StickyNavbar />
      
      <Hero />
      
      <main className="flex-grow">
        
        {/* 2. SECTION: LANCHES E PRATOS PRINCIPAIS */}
        <section id="section-snacks" className="py-24 container mx-auto px-6 lg:px-24">
          <SectionTitle 
            title="Lanches e clássicos" 
            subtitle="Sabores autênticos para o seu dia" 
          />
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-4 max-w-5xl mx-auto"
          >
            {loading 
              ? Array(6).fill(0).map((_, i) => <MenuCardSkeleton key={i} />)
              : MENU_ITEMS.snacks.map((item, index) => (
                  <MenuCard key={item.id} item={item} index={index} />
                ))
            }
          </motion.div>
        </section>

        {/* 3. SECTION: PRATOS NA CHAPA */}
        <section className="py-24 bg-sepia-100 border-y border-sepia-200 relative">
          <div className="container mx-auto px-6 lg:px-24">
            <SectionTitle 
              title="Direto da chapa" 
              subtitle="Crocantes, quentes e feitos na hora" 
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-4 max-w-5xl mx-auto">
              {loading
                ? Array(4).fill(0).map((_, i) => <ChapaCardSkeleton key={i} />)
                : MENU_ITEMS.chapa.map((item, index) => (
                    <MenuCard key={item.id} item={item} index={index} />
                ))
              }
            </div>
          </div>
        </section>

        {/* 4. SECTION: DESTAQUES ARTESANAIS (Antigo Especiais) - With Parallax */}
        <ParallaxSection 
          id="section-specials"
          backgroundImage="https://static.wixstatic.com/media/1f17f3_a5244a224cde47f284bd1bfc60e92e83~mv2.jpeg"
          overlayOpacity={0.85}
        >
            <SectionTitle 
              title="Destaques artesanais" 
              subtitle="Receitas exclusivas feitas com carinho" 
              light={true}
            />
            <motion.div className="mt-16">
              {loading
                ? Array(2).fill(0).map((_, i) => <SpecialCardSkeleton key={i} reversed={i % 2 !== 0} />)
                : MENU_ITEMS.specials.map((item, index) => (
                    <SpecialCard key={item.id} item={item} reversed={index % 2 !== 0} />
                  ))
              }
            </motion.div>
        </ParallaxSection>

        {/* 6. SECTION: BEBIDAS (GRID) */}
        <section id="section-drinks" className="py-28 bg-coffee-900 text-white relative overflow-hidden">
          {/* Background texture */}
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/dark-leather.png')]"></div>
          
          <div className="container mx-auto px-6 lg:px-12 mb-12 relative z-10">
            <SectionTitle 
              title="Bebidas" 
              subtitle="Sucos naturais e seleções refrescantes" 
              light
            />
            
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mt-12"
            >
                {loading
                  ? Array(6).fill(0).map((_, i) => <DrinkCardSkeleton key={i} />)
                  : MENU_ITEMS.drinks.map((item, index) => (
                      <DrinkCard key={item.id} item={item} index={index} />
                    ))
                }
            </motion.div>
          </div>
        </section>

        {/* 7. SECTION: SOBREMESAS - With Parallax */}
        <ParallaxSection
          id="section-desserts"
          backgroundImage="https://images.unsplash.com/photo-1481391319762-47dff72954d9?q=80&w=1920"
          overlayOpacity={0.80}
        >
          <SectionTitle 
            title="Confeitaria" 
            subtitle="Finalize com doçura e elegância" 
            light={true}
          />
          <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {loading
              ? Array(3).fill(0).map((_, i) => <DessertCardSkeleton key={i} />)
              : MENU_ITEMS.desserts.map((item, i) => (
                  <motion.div 
                    key={item.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.8, ease: "easeOut" }}
                    whileHover={{ y: -10 }}
                    className="group relative h-[500px] rounded-lg overflow-hidden shadow-2xl cursor-pointer"
                  >
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 filter brightness-[0.8] group-hover:brightness-95"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-coffee-900 via-transparent to-transparent opacity-80"></div>
                    
                    <div className="absolute bottom-0 left-0 w-full p-10 flex flex-col items-center text-center">
                      <h3 className="text-3xl font-playfair font-bold text-white mb-2 drop-shadow-md">{item.title}</h3>
                      
                      {/* PREÇO VISÍVEL AQUI */}
                      <span className="font-playfair font-bold text-gold-400 text-2xl mb-4 block">
                         {typeof item.price === 'number' 
                          ? `R$ ${item.price.toFixed(2).replace('.', ',')}` 
                          : `R$ ${item.price}`}
                      </span>

                      <div className="w-8 h-0.5 bg-gold-500 mb-4 opacity-70 group-hover:w-16 transition-all duration-500"></div>
                      <p className="text-gray-200 font-montserrat text-sm mb-6 max-w-xs opacity-80 group-hover:opacity-100 transition-opacity">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))
            }
          </motion.div>
        </ParallaxSection>
      </main>

      <Footer />
      <BottomNav />
    </div>
  );
};

export default App;