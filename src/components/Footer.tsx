import { useLanguage } from '../contexts/LanguageContext';
import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Footer() {
  const { t, isRtl } = useLanguage();

  return (
    <footer className="bg-[#0a0a0a] pt-20 pb-24 md:pb-10 border-t border-brand-gold/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="flex flex-col text-start">
            <a href="#" className="font-serif text-3xl font-bold text-brand-gold mb-6 inline-block text-start">
              أرابيسك
            </a>
            <p className="text-white/60 mb-6 leading-relaxed">
              {t(
                'نقدم لك تجربة طعام استثنائية تمزج بين أصالة المطبخ الشرقي واللمسة العصرية الفاخرة.',
                'Providing an exceptional dining experience that blends the authenticity of oriental cuisine with a luxury modern touch.'
              )}
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-brand-gold hover:text-brand-dark transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-brand-gold hover:text-brand-dark transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="flex flex-col text-start">
            <h4 className="text-white font-bold text-xl mb-6">{t('روابط سريعة', 'Quick Links')}</h4>
            <ul className="space-y-4 text-white/60">
              <li><a href="#" className="hover:text-brand-gold transition-colors">{t('القائمة', 'Menu')}</a></li>
              <li><a href="#" className="hover:text-brand-gold transition-colors">{t('العروض', 'Offers')}</a></li>
              <li><a href="#" className="hover:text-brand-gold transition-colors">{t('احجز طاولة', 'Reserve Table')}</a></li>
              <li><a href="#" className="hover:text-brand-gold transition-colors">{t('اراء العملاء', 'Reviews')}</a></li>
            </ul>
          </div>

          <div className="flex flex-col text-start">
            <h4 className="text-white font-bold text-xl mb-6">{t('تواصل معنا', 'Contact Us')}</h4>
            <ul className="space-y-4 text-white/60">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-gold shrink-0 mt-1" />
                <span>{t('١٢ شارع التسعين، التجمع الخامس، القاهرة', '12 90th St, 5th Settlement, Cairo')}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-gold shrink-0" />
                <span dir="ltr">+20 123 456 7890</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-brand-gold shrink-0" />
                <span>info@arabesque.com</span>
              </li>
            </ul>
          </div>

          <div className="flex flex-col text-start">
            <h4 className="text-white font-bold text-xl mb-6">{t('ساعات العمل', 'Working Hours')}</h4>
            <ul className="space-y-4 text-white/60">
              <li className="flex justify-between border-b border-white/10 pb-2">
                <span>{t('السبت - الأربعاء', 'Sat - Wed')}</span>
                <span dir="ltr">1:00 PM - 12:00 AM</span>
              </li>
              <li className="flex justify-between border-b border-white/10 pb-2 text-brand-gold">
                <span>{t('الخميس - الجمعة', 'Thu - Fri')}</span>
                <span dir="ltr">1:00 PM - 2:00 AM</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="text-center border-t border-white/10 pt-8 text-white/40 text-sm">
          <p>© {new Date().getFullYear()} Arabesque. {t('جميع الحقوق محفوظة.', 'All rights reserved.')}</p>
        </div>
      </div>
    </footer>
  );
}
