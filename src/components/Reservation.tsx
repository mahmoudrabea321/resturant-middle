import { motion } from 'motion/react';
import { useLanguage } from '../contexts/LanguageContext';
import { CalendarDays, Clock, Users, MessageSquare } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Reservation() {
  const { t, isRtl } = useLanguage();

  return (
    <section id="reservation" className="py-24 bg-brand-charcoal relative">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-10"></div>
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-brand-dark border border-brand-gold/10 rounded-[40px] p-8 md:p-14 shadow-2xl relative overflow-hidden">
          {/* Subtle gradient glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-brand-gold/5 blur-[100px] pointer-events-none"></div>
          <div className="text-center mb-12">
             <span className="text-brand-gold uppercase tracking-widest text-sm font-bold mb-2 block">
                {t('احجز مكانك', 'Book Your Spot')}
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-white font-bold">
                {t('طاولة بانتظارك', 'A Table is Waiting for You')}
              </h2>
          </div>

          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name */}
              <div>
                <label className="block text-white/70 text-sm mb-2 text-start">
                  {t('الاسم بالكامل', 'Full Name')}
                </label>
                <input 
                  type="text" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-gold transition-colors text-start"
                  placeholder={t('أدخل اسمك', 'Enter your name')}
                />
              </div>

               {/* Phone */}
               <div>
                <label className="block text-white/70 text-sm mb-2 text-start">
                  {t('رقم الهاتف', 'Phone Number')}
                </label>
                <input 
                  type="tel" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-gold transition-colors text-start"
                  placeholder={t('أدخل رقم هاتفك', 'Enter your phone digit')}
                  dir="ltr"
                />
              </div>

              {/* Date */}
              <div className="relative">
                <label className="block text-white/70 text-sm mb-2 text-start">
                  {t('التاريخ', 'Date')}
                </label>
                <div className="relative">
                  <input 
                    type="date" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-gold transition-colors text-start"
                  />
                  {/* Calendar icon overlay if needed, native date picker has its own */}
                </div>
              </div>

              {/* Time */}
              <div className="relative">
                <label className="block text-white/70 text-sm mb-2 text-start">
                  {t('الوقت', 'Time')}
                </label>
                <div className="relative">
                  <select 
                    defaultValue=""
                    className="w-full bg-[#1e1e1e] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-gold transition-colors appearance-none text-start"
                  >
                    <option value="" disabled>{t('اختر الوقت', 'Select Time')}</option>
                    <option value="13:00">1:00 PM</option>
                    <option value="14:00">2:00 PM</option>
                    <option value="15:00">3:00 PM</option>
                    <option value="20:00">8:00 PM</option>
                    <option value="21:00">9:00 PM</option>
                    <option value="22:00">10:00 PM</option>
                  </select>
                  <Clock className={cn("absolute top-1/2 -translate-y-1/2 w-5 h-5 text-white/40 pointer-events-none", isRtl ? "left-4" : "right-4")} />
                </div>
              </div>

               {/* Guests */}
               <div className="relative md:col-span-2">
                <label className="block text-white/70 text-sm mb-2 text-start">
                  {t('عدد الأشخاص', 'Number of Guests')}
                </label>
                <div className="relative">
                  <select 
                    defaultValue="2"
                    className="w-full bg-[#1e1e1e] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-gold transition-colors appearance-none text-start"
                  >
                    <option value="1">1 {t('شخص', 'Person')}</option>
                    <option value="2">2 {t('شخصين', 'People')}</option>
                    <option value="3">3 {t('أشخاص', 'People')}</option>
                    <option value="4">4 {t('أشخاص', 'People')}</option>
                    <option value="5">5 {t('أشخاص', 'People')}</option>
                    <option value="6+">+6 {t('أشخاص', 'People')}</option>
                  </select>
                  <Users className={cn("absolute top-1/2 -translate-y-1/2 w-5 h-5 text-white/40 pointer-events-none", isRtl ? "left-4" : "right-4")} />
                </div>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-brand-gold text-brand-charcoal font-bold text-xl py-4 rounded-xl shadow-lg shadow-brand-gold/20 flex items-center justify-center gap-2 mt-8"
              type="button"
            >
              <CalendarDays className="w-6 h-6" />
              {t('تأكيد الحجز', 'Confirm Reservation')}
            </motion.button>

            <button 
              type="button"
              className="w-full bg-[#25D366] text-white font-bold text-lg py-4 rounded-xl shadow-lg shadow-green-500/20 flex items-center justify-center gap-2 mt-4 hover:bg-[#20bd5a] transition-colors"
            >
              <MessageSquare className="w-6 h-6" />
              {t('احجز عبر الواتساب', 'Book via WhatsApp')}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
