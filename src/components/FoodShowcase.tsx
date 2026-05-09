import { motion } from 'motion/react';
import { useLanguage } from '../contexts/LanguageContext';
import { cn } from '../lib/utils';
import { Play } from 'lucide-react';

export default function FoodShowcase() {
  const { t, isRtl } = useLanguage();

  return (
    <section className="py-24 bg-brand-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: isRtl ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className={cn("flex flex-col space-y-6 text-start leading-relaxed")}
          >
            <span className="text-brand-gold uppercase tracking-widest text-sm font-bold">
              {t('قصة المذاق', 'The Story of Taste')}
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-white font-bold leading-tight">
              {t('نحن لا نطبخ فقط،', 'We don’t just cook,')} <br />
              <span className="text-brand-gold italic">
                {t('نحن نصنع الفن.', 'we create art.')}
              </span>
            </h2>
            <p className="text-white/70 text-lg leading-relaxed">
              {t(
                'منذ عام 1998، ونحن نحرص على تقديم أفضل تجربة طعام شرقي مستوحاة من التراث الأصيل. طهاتنا يختارون أجود أنواع اللحوم والخضروات الطازجة يومياً ليقدموا لكم أطباقاً لا تُنسى.',
                'Since 1998, we have been dedicated to providing the best oriental dining experience inspired by authentic heritage. Our chefs select the finest meats and fresh vegetables daily to serve you unforgettable dishes.'
              )}
            </p>
            
            <div className="pt-6">
              <button className="flex items-center gap-4 group">
                <div className="w-14 h-14 rounded-full border-2 border-brand-gold flex justify-center items-center group-hover:bg-brand-gold transition-colors">
                  <Play className="w-5 h-5 text-brand-gold group-hover:text-brand-dark ml-1" />
                </div>
                <span className="text-white font-serif text-lg group-hover:text-brand-gold transition-colors">
                  {t('شاهد قصة مطعمنا', 'Watch Our Story')}
                </span>
              </button>
            </div>
            
            <div className="grid grid-cols-2 gap-6 pt-10 border-t border-white/10 mt-8">
              <div>
                <h4 className="text-4xl font-serif text-brand-gold mb-2">25+</h4>
                <p className="text-white/60 text-sm uppercase tracking-wider">{t('عام من الخبرة', 'Years of Experience')}</p>
              </div>
              <div>
                <h4 className="text-4xl font-serif text-brand-gold mb-2">50+</h4>
                <p className="text-white/60 text-sm uppercase tracking-wider">{t('شيف محترف', 'Professional Chefs')}</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative lg:h-[600px] h-[400px] rounded-[40px] overflow-hidden"
          >
            {/* Cinematic Images with Parallax effect feeling */}
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            
            {/* Overlay detail */}
            <div className="absolute bottom-8 left-8 right-8 glass-panel p-6 rounded-2xl flex items-center justify-between">
              <div className="text-white text-start">
                <h4 className="font-serif text-2xl mb-1">{t('لحوم طازجة', 'Fresh Meats')}</h4>
                <p className="text-white/70 text-sm">{t('يومياً من مزارعنا', 'Daily from our farms')}</p>
              </div>
              <div className="w-12 h-12 bg-brand-gold rounded-full flex items-center justify-center">
                <span className="text-brand-dark font-serif text-xl">100%</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
