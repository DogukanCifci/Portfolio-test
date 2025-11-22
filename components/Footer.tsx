import React from 'react';
import { Mail, Phone, MapPin, Twitter, Linkedin, Github, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import RevealOnScroll from './RevealOnScroll';

const Footer: React.FC = () => {
  const { t, dir } = useLanguage();

  return (
    <footer id="contact" className="bg-[#02040a] pt-24 pb-12 border-t border-white/5 relative overflow-hidden">
        {/* Glow Effect */}
        <div className="absolute bottom-0 left-0 w-full h-[500px] bg-gradient-to-t from-brand-900/10 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-16">
            
            {/* Contact Form */}
            <RevealOnScroll>
                <div className="bg-white/[0.02] p-8 md:p-10 rounded-3xl border border-white/5 backdrop-blur-sm hover:border-white/10 transition-colors shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                        <div className="w-1 h-8 bg-brand-500 rounded-full"></div>
                        {t.footer.contactTitle}
                    </h3>
                    <form className="space-y-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <input type="text" placeholder={t.footer.namePlaceholder} className="w-full bg-[#0a0a12] border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all placeholder-gray-600 text-sm" />
                            <input type="email" placeholder={t.footer.emailPlaceholder} className="w-full bg-[#0a0a12] border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all placeholder-gray-600 text-sm" />
                        </div>
                        <input type="text" placeholder={t.footer.subjectPlaceholder} className="w-full bg-[#0a0a12] border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all placeholder-gray-600 text-sm" />
                        <textarea rows={4} placeholder={t.footer.messagePlaceholder} className="w-full bg-[#0a0a12] border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all placeholder-gray-600 text-sm resize-none"></textarea>
                        <button type="button" className="w-full bg-gradient-to-r from-brand-600 to-brand-700 hover:from-brand-500 hover:to-brand-600 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-3 hover:shadow-[0_0_30px_rgba(124,58,237,0.3)] transform hover:-translate-y-1">
                            {dir === 'rtl' ? <Send size={18} className="rotate-180" /> : <Send size={18} />}
                            {t.footer.sendBtn}
                        </button>
                    </form>
                </div>
            </RevealOnScroll>

            {/* Contact Info */}
            <RevealOnScroll delay={200}>
                <div className="flex flex-col justify-center space-y-10 h-full">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                            {t.footer.promoTitle} <br/>
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-purple-400">{t.footer.promoSubtitle}</span>
                        </h2>
                        <p className="text-gray-400 max-w-lg text-lg leading-relaxed">
                            {t.footer.promoDesc}
                        </p>
                    </div>

                    <div className="space-y-8">
                        <div className="flex items-center gap-5 group">
                            <div className="p-4 bg-white/5 rounded-2xl text-brand-400 group-hover:bg-brand-500 group-hover:text-white transition-all duration-300 shadow-lg">
                                <Mail size={24} />
                            </div>
                            <div>
                                <div className="text-sm text-gray-500 font-bold uppercase tracking-wider mb-1">{t.footer.emailLabel}</div>
                                <a href="mailto:info@nexusdigital.com" className="text-white text-lg font-medium hover:text-brand-400 transition-colors">info@nexusdigital.com</a>
                            </div>
                        </div>
                        <div className="flex items-center gap-5 group">
                            <div className="p-4 bg-white/5 rounded-2xl text-brand-400 group-hover:bg-brand-500 group-hover:text-white transition-all duration-300 shadow-lg">
                                <Phone size={24} />
                            </div>
                            <div>
                                <div className="text-sm text-gray-500 font-bold uppercase tracking-wider mb-1">{t.footer.phoneLabel}</div>
                                <a href="tel:+905551234567" className="text-white text-lg font-medium hover:text-brand-400 transition-colors">+90 (555) 123 45 67</a>
                            </div>
                        </div>
                        <div className="flex items-center gap-5 group">
                            <div className="p-4 bg-white/5 rounded-2xl text-brand-400 group-hover:bg-brand-500 group-hover:text-white transition-all duration-300 shadow-lg">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <div className="text-sm text-gray-500 font-bold uppercase tracking-wider mb-1">{t.footer.officeLabel}</div>
                                <p className="text-white text-lg font-medium">Teknopark, İstanbul</p>
                            </div>
                        </div>
                    </div>
                </div>
            </RevealOnScroll>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-gray-600 text-sm font-medium">
                {t.footer.rights}
            </div>
            <div className="flex gap-6">
                <a href="#" className="text-gray-500 hover:text-white transition-colors transform hover:scale-125 hover:rotate-6"><Twitter size={20} /></a>
                <a href="#" className="text-gray-500 hover:text-white transition-colors transform hover:scale-125 hover:-rotate-6"><Linkedin size={20} /></a>
                <a href="#" className="text-gray-500 hover:text-white transition-colors transform hover:scale-125 hover:rotate-6"><Github size={20} /></a>
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;