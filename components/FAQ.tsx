import React, { useState } from 'react';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const FAQ: React.FC = () => {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-dark-bg">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
            <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 text-brand-400">
                <HelpCircle />
            </div>
            <h2 className="text-2xl font-bold text-white">{t.faq.title}</h2>
            <p className="text-gray-500 text-sm mt-2">{t.faq.subtitle}</p>
        </div>

        <div className="space-y-4">
            {t.faq.items.map((faq: any, index: number) => (
                <div key={index} className="bg-white/[0.02] border border-white/5 rounded-lg overflow-hidden">
                    <button 
                        className="w-full flex items-center justify-between p-5 text-left hover:bg-white/[0.02] transition-colors"
                        onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    >
                        <span className="text-gray-200 font-medium text-sm md:text-base">{faq.question}</span>
                        {openIndex === index ? <Minus size={18} className="text-brand-400" /> : <Plus size={18} className="text-gray-500" />}
                    </button>
                    <div className={`transition-all duration-300 ease-in-out overflow-hidden ${openIndex === index ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
                        <div className="p-5 pt-0 text-gray-400 text-sm leading-relaxed border-t border-white/5 mt-2">
                            {faq.answer}
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;