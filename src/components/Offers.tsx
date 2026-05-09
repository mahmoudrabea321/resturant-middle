import { motion } from 'motion/react';
import { useLanguage } from '../contexts/LanguageContext';
import { Percent, Clock } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Offers() {
  const { t, isRtl } = useLanguage();

  const offers = [
    {
      id: 1,
      arTitle: 'عرض العائلة الكبير',
      enTitle: 'Big Family Offer',
      arDesc: '١ كيلو كباب وكفتة + نص طرب + ٢ حواوشي + سلطات وعيش',
      enDesc: '1 KG Kebab & Kofta + 0.5 KG Tarb + 2 Hawawshi + Salads & Bread',
      oldPrice: 1200,
      newPrice: 950,
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      validUntil: '2026-06-01'
    },
    {
      id: 2,
      arTitle: 'كومبو الأكيلة',
      enTitle: 'Foodie Combo',
      arDesc: '٢ طاجن بامية باللحمة + ملوخية + أرز معمر + ٢ شوربة لسان عصفور',
      enDesc: '2 Okra Tagines + Molokhia + Moammar Rice + 2 Orzo Soups',
      oldPrice: 650,
      newPrice: 499,
      image: 'https://images.unsplash.com/photo-1547592180-85f173990554?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      validUntil: '2026-05-15'
    }
  ];

  return (
    <section id="offers" className="py-24 bg-brand-charcoal relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <span className="text-brand-red uppercase tracking-widest text-sm font-bold mb-2 flex items-center gap-2">
              <Percent className="w-4 h-4" />
              {t('عروض حصرية', 'Exclusive Offers')}
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-white font-bold">
              {t('خصومات لا تفوتك!', 'Discounts You Can\'t Miss!')}
            </h2>
          </div>
          <motion.div 
            animate={{ opacity: [1, 0.5, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex items-center gap-2 text-white/50 bg-white/5 px-4 py-2 rounded-full mt-4 md:mt-0"
          >
            <Clock className="w-5 h-5" />
            <span className="text-sm">{t('لفترة محدودة', 'Limited Time')}</span>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {offers.map((offer, index) => (
            <motion.div
              key={offer.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              className="group relative overflow-hidden rounded-3xl bg-brand-dark border border-white/5 hover:border-brand-gold/50 transition-all duration-500 flex flex-col md:flex-row"
            >
              <div className="w-full md:w-2/5 h-64 md:h-auto overflow-hidden relative">
                <img 
                  src={offer.image} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                  alt=""
                />
                <div className="absolute top-4 left-4 bg-brand-gold text-brand-charcoal text-[10px] font-black px-2 py-1 rounded uppercase tracking-tighter shadow-[0_0_15px_rgba(212,175,55,0.4)]">
                  {t('توفير', 'Save')} {offer.oldPrice - offer.newPrice} {t('ج.م', 'EGP')}
                </div>
              </div>
              <div className="w-full md:w-3/5 p-8 flex flex-col justify-center">
                <h3 className="font-serif text-2xl text-white font-bold mb-3 group-hover:text-brand-gold transition-colors">
                  {isRtl ? offer.arTitle : offer.enTitle}
                </h3>
                <p className="text-white/60 mb-6 flex-grow leading-relaxed">
                  {isRtl ? offer.arDesc : offer.enDesc}
                </p>
                <div className="flex items-end justify-between border-t border-white/10 pt-4">
                  <div>
                    <span className="text-white/40 line-through text-sm block mb-1">
                      {offer.oldPrice} {t('ج.م', 'EGP')}
                    </span>
                    <span className="text-brand-gold font-bold text-3xl">
                      {offer.newPrice} <span className="text-lg">{t('ج.م', 'EGP')}</span>
                    </span>
                  </div>
                  <button className="bg-brand-gold hover:bg-brand-gold-light text-brand-charcoal px-6 py-2 rounded-xl font-bold text-sm transition-all transform hover:scale-105 shadow-lg shadow-brand-gold/20">
                    {t('اطلب العرض', 'Claim Offer')}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
