import { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Menu, X, ShoppingBag, Globe, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { lang, setLang, t, isRtl } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t('القائمة', 'Menu'), href: '#menu' },
    { name: t('عروضنا', 'Offers'), href: '#offers' },
    { name: t('عن المطعم', 'About'), href: '#about' },
    { name: t('تواصل معنا', 'Contact'), href: '#contact' },
  ];

  const handleLangToggle = () => {
    setLang(lang === 'ar' ? 'en' : 'ar');
  };

  return (
    <>
      <nav
        className={cn(
          'fixed w-full z-50 transition-all duration-300',
          isScrolled ? 'border-b border-brand-gold/20 bg-brand-charcoal/90 backdrop-blur-md py-3' : 'bg-transparent py-5'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <a href="#" className="font-serif text-3xl font-bold text-brand-gold">
                أرابيسك
              </a>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8 space-x-reverse">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-white/90 hover:text-brand-gold transition-colors font-medium text-lg"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center space-x-4 space-x-reverse">
              <button 
                onClick={handleLangToggle}
                className="flex items-center px-4 py-2 border border-brand-gold/40 rounded-full text-xs font-bold hover:bg-brand-gold hover:text-brand-charcoal transition-all text-white/90"
              >
                <Globe className="w-5 h-5 mr-1" />
                <span className="uppercase text-sm font-bold tracking-wider">{lang === 'ar' ? 'EN' : 'AR'}</span>
              </button>
              <button className="relative text-white/90 hover:text-brand-gold transition">
                <ShoppingBag className="w-6 h-6" />
                <span className="absolute -top-1 -right-1 bg-brand-red text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">0</span>
              </button>
              <button className="bg-brand-gold hover:bg-brand-gold-light text-brand-charcoal px-6 py-2 rounded-full font-bold text-sm transition-all transform hover:scale-105 shadow-lg shadow-brand-gold/20">
                {t('احجز طاولة', 'Reserve Table')}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center space-x-4 space-x-reverse">
              <button className="relative text-white/90">
                <ShoppingBag className="w-6 h-6" />
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-white"
              >
                {isMobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-brand-charcoal pt-24 px-4"
          >
            <div className="flex flex-col space-y-6 text-center">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-2xl text-white hover:text-brand-gold transition-colors font-serif"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-6 border-t border-white/10 flex flex-col items-center space-y-4">
                <button 
                  onClick={() => {
                    handleLangToggle();
                    setIsMobileMenuOpen(false);
                  }}
                  className="flex items-center text-white text-xl"
                >
                  <Globe className="w-6 h-6 mr-2" />
                  {lang === 'ar' ? 'English' : 'عربي'}
                </button>
                <button className="bg-brand-gold text-brand-dark w-full py-4 rounded-full font-bold text-xl mt-4">
                  {t('احجز طاولة الآن', 'Reserve Table Now')}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
