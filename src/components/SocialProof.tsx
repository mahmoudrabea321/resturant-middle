import { motion } from 'motion/react';
import { useLanguage } from '../contexts/LanguageContext';
import { reviews } from '../data/mockData';
import { Star, Quote } from 'lucide-react';
import { cn } from '../lib/utils';

export default function SocialProof() {
  const { t, isRtl } = useLanguage();

  return (
    <section className="py-24 bg-brand-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-brand-gold uppercase tracking-widest text-sm font-bold mb-2 block">
            {t('آراء عملائنا', 'Client Reviews')}
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-white font-bold">
            {t('ماذا يقولون عنا؟', 'What They Say About Us?')}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              key={review.id}
              className="bg-brand-charcoal border border-white/5 rounded-3xl p-8 relative hover:border-brand-gold/30 transition-colors"
            >
              <Quote className={cn("absolute text-brand-gold/20 w-16 h-16 pointer-events-none", isRtl ? "top-6 left-6" : "top-6 right-6")} />
              
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-brand-gold text-brand-gold" />
                ))}
              </div>
              
              <p className="text-white/80 text-lg leading-relaxed mb-8 min-h-[80px] text-start">
                "{review.text}"
              </p>
              
              <div className="flex items-center gap-4 text-start">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-brand-gold to-yellow-600 flex items-center justify-center text-brand-dark font-bold text-xl">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-white font-bold">{review.name}</h4>
                  <span className="text-white/40 text-sm">{review.date}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <div className="inline-flex items-center gap-2 bg-white/5 rounded-full px-6 py-3 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer">
            <img src="https://upload.wikimedia.org/wikipedia/commons/e/e7/Instagram_logo_2016.svg" alt="Instagram" className="w-6 h-6" />
            <span className="text-white font-medium">{t('تابعنا على انستجرام @arabesque_rest', 'Follow us on Instagram @arabesque_rest')}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
