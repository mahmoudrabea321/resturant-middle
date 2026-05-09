import { motion } from 'motion/react';
import { useLanguage } from '../contexts/LanguageContext';
import { ChevronDown, Utensils, PhoneCall } from 'lucide-react';

export default function Hero() {
  const { t, isRtl } = useLanguage();

  return (
    <div className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1542382103-61bba10dcbb9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
          alt="Restaurant Ambiance"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-brand-charcoal"></div>
        {/* Cinematic noise/texture can be added here if needed */}
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="bg-brand-gold text-brand-charcoal text-[10px] sm:text-xs font-black px-3 py-1.5 rounded uppercase tracking-[0.2em] inline-block mb-4">
            {t('تجربة طعام لا تُنسى', 'An Unforgettable Dining Experience')}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-6 leading-tight drop-shadow-2xl"
        >
          {t('مذاق الأصالة', 'Taste of')} <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold to-yellow-600">
            {t('الشرق', 'Authenticity')}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="max-w-2xl text-lg md:text-xl text-gray-300 font-light mb-10"
        >
          {t(
            'نقدم لكم أشهى الأطباق الشرقية والمشويات الفاخرة بلمسة عصرية وسط أجواء ساحرة تعكس كرم الضيافة العربي.',
            'We offer the finest oriental dishes and premium grills with a modern touch in a magical atmosphere reflecting Arabian hospitality.'
          )}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <button className="w-full sm:w-auto px-10 py-5 bg-brand-gold hover:bg-brand-gold-light text-brand-charcoal font-black rounded-2xl shadow-2xl shadow-brand-gold/30 text-lg transition-transform transform hover:scale-105 flex items-center justify-center gap-2">
            <Utensils className="w-5 h-5" />
            {t('اطلب الآن', 'Order Now')}
          </button>
          <button className="w-full sm:w-auto px-10 py-5 bg-white/10 backdrop-blur-xl text-white font-bold rounded-2xl border border-white/20 text-lg hover:bg-white/20 transition-all flex items-center justify-center gap-2">
            <PhoneCall className="w-5 h-5" />
            {t('احجز طاولتك', 'Reserve Table')}
          </button>
        </motion.div>

        {/* Floating Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="mt-16 flex items-center gap-8 text-neutral-400 text-sm font-medium bg-black/40 backdrop-blur-md p-6 rounded-2xl border border-white/10"
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-brand-gold font-bold text-2xl font-serif">4.9</span>
            <span>{t('تقييم العملاء', 'Customer Rating')}</span>
          </div>
          <div className="w-px h-10 bg-white/20"></div>
          <div className="flex flex-col items-center gap-2">
            <span className="text-brand-gold font-bold text-2xl font-serif">15k+</span>
            <span>{t('طلب توصيل', 'Delivery Orders')}</span>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 animate-bounce cursor-pointer hover:text-brand-gold transition-colors"
      >
        <ChevronDown className="w-8 h-8" />
      </motion.div>
    </div>
  );
}
