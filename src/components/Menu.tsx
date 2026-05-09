import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../contexts/LanguageContext';
import { menuCategories, menuItems } from '../data/mockData';
import { cn } from '../lib/utils';
import { ShoppingCart, Flame, Star } from 'lucide-react';

export default function Menu() {
  const { t, isRtl } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredItems = activeCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.categoryId === activeCategory);

  return (
    <section id="menu" className="py-24 bg-brand-charcoal relative">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold/5 rounded-full blur-3xl -translate-y-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-brand-gold uppercase tracking-widest text-sm font-bold mb-2 block"
          >
            {t('قائمتنا الفاخرة', 'Our Premium Menu')}
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl text-white font-bold"
          >
            {t('اكتشف أشهى الأطباق', 'Discover Delicious Dishes')}
          </motion.h2>
        </div>

        {/* Categories Tab */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {menuCategories.map((category, index) => (
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={cn(
                'px-5 py-2 rounded-full text-xs transition-all duration-300 whitespace-nowrap',
                activeCategory === category.id
                  ? 'bg-brand-gold text-brand-charcoal font-bold shadow-md shadow-brand-gold/20'
                  : 'bg-[#1A1A1A] text-white/60 font-medium hover:bg-white/10 hover:text-white border border-white/5'
              )}
            >
              {isRtl ? category.ar : category.en}
            </motion.button>
          ))}
        </div>

        {/* Menu Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                className="group bg-brand-dark rounded-3xl overflow-hidden border border-white/5 hover:border-brand-gold/50 transition-all duration-500 flex flex-col h-full"
              >
                {/* Image Section */}
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={isRtl ? item.arName : item.enName} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/90 to-transparent"></div>
                  
                  {/* Badges */}
                  <div className={cn("absolute top-4 flex flex-col gap-2", isRtl ? "right-4" : "left-4")}>
                    {item.popular && (
                      <span className="bg-brand-gold text-brand-dark text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-md">
                        <Star className="w-3 h-3 fill-current" />
                        {t('الأكثر مبيعاً', 'Best Seller')}
                      </span>
                    )}
                    {item.spicy && (
                      <span className="bg-brand-red text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-md">
                        <Flame className="w-3 h-3 fill-current" />
                        {t('حار', 'Spicy')}
                      </span>
                    )}
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-serif text-2xl font-bold text-white group-hover:text-brand-gold transition-colors">
                      {isRtl ? item.arName : item.enName}
                    </h3>
                    <span className="font-bold text-xl text-brand-gold shrink-0 mt-1">
                      {item.price} {t('ج.م', 'EGP')}
                    </span>
                  </div>
                  
                  <p className="text-white/60 text-sm leading-relaxed mb-6 flex-grow">
                    {isRtl ? item.arDesc : item.enDesc}
                  </p>

                  <button className="w-full py-3 bg-white/5 rounded-xl text-sm font-bold group-hover:bg-brand-gold group-hover:text-brand-charcoal transition-all flex justify-center items-center gap-2">
                    <ShoppingCart className="w-5 h-5" />
                    {t('أضف للسلة', 'Add to Cart')}
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
