import React from 'react';
import { motion } from 'framer-motion';
import { Search, PenTool, Code2, Rocket } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Process: React.FC = () => {
  const { t } = useLanguage();

  const icons = [Search, PenTool, Code2, Rocket];

  return (
    <section className="py-24 bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
           <motion.span 
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             className="text-indigo-400 text-sm font-bold tracking-widest uppercase"
           >
             {t.process.title}
           </motion.span>
           <motion.h2 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             className="text-3xl md:text-4xl font-bold text-white mt-2"
           >
             {t.process.subtitle}
           </motion.h2>
        </div>

        <div className="relative">
           {/* Connection Line */}
           <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-800 -translate-y-1/2 hidden md:block" />
           
           <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
              {t.process.steps.map((step: any, index: number) => {
                 const Icon = icons[index];
                 return (
                    <motion.div
                       key={index}
                       initial={{ opacity: 0, y: 30 }}
                       whileInView={{ opacity: 1, y: 0 }}
                       viewport={{ once: true }}
                       transition={{ delay: index * 0.2 }}
                       className="relative z-10 bg-slate-900 md:bg-transparent pt-4 md:pt-0"
                    >
                       <div className="w-16 h-16 mx-auto bg-slate-800 border-2 border-indigo-500 rounded-full flex items-center justify-center mb-6 shadow-[0_0_20px_-5px_rgba(99,102,241,0.5)] relative group">
                          <Icon className="w-8 h-8 text-indigo-400 group-hover:scale-110 transition-transform" />
                          <div className="absolute -top-2 -right-2 w-6 h-6 bg-slate-700 rounded-full flex items-center justify-center text-xs font-bold text-white border border-slate-600">
                             {index + 1}
                          </div>
                       </div>
                       <div className="text-center">
                          <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                          <p className="text-slate-400 text-sm">{step.desc}</p>
                       </div>
                    </motion.div>
                 );
              })}
           </div>
        </div>
      </div>
    </section>
  );
};

export default Process;