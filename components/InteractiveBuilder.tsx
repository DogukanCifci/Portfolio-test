import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Smartphone, Monitor, Layers, 
  Zap, Shield, Layout, 
  Rocket, Building, Globe,
  Cpu, CheckCircle, ChevronRight, RefreshCcw
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const InteractiveBuilder: React.FC = () => {
  const { t } = useLanguage();
  const [step, setStep] = useState(1);
  const [selections, setSelections] = useState({
    platform: '',
    focus: '',
    scale: ''
  });

  const nextStep = (key: string, value: string) => {
    setSelections(prev => ({ ...prev, [key]: value }));
    setStep(prev => prev + 1);
  };

  const reset = () => {
    setStep(1);
    setSelections({ platform: '', focus: '', scale: '' });
  };

  const steps = [
    {
      id: 1,
      key: 'platform',
      title: t.builder.steps.platform,
      options: [
        { id: 'web', label: t.builder.options.web, icon: Monitor, color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/30' },
        { id: 'mobile', label: t.builder.options.mobile, icon: Smartphone, color: 'text-pink-400', bg: 'bg-pink-500/10', border: 'border-pink-500/30' },
        { id: 'cross', label: t.builder.options.cross, icon: Layers, color: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/30' },
      ]
    },
    {
      id: 2,
      key: 'focus',
      title: t.builder.steps.focus,
      options: [
        { id: 'speed', label: t.builder.options.speed, icon: Zap, color: 'text-yellow-400', bg: 'bg-yellow-500/10', border: 'border-yellow-500/30' },
        { id: 'ui', label: t.builder.options.ui, icon: Layout, color: 'text-cyan-400', bg: 'bg-cyan-500/10', border: 'border-cyan-500/30' },
        { id: 'security', label: t.builder.options.security, icon: Shield, color: 'text-green-400', bg: 'bg-green-500/10', border: 'border-green-500/30' },
      ]
    },
    {
      id: 3,
      key: 'scale',
      title: t.builder.steps.scale,
      options: [
        { id: 'mvp', label: t.builder.options.mvp, icon: Rocket, color: 'text-orange-400', bg: 'bg-orange-500/10', border: 'border-orange-500/30' },
        { id: 'biz', label: t.builder.options.biz, icon: Building, color: 'text-indigo-400', bg: 'bg-indigo-500/10', border: 'border-indigo-500/30' },
        { id: 'ent', label: t.builder.options.ent, icon: Globe, color: 'text-teal-400', bg: 'bg-teal-500/10', border: 'border-teal-500/30' },
      ]
    }
  ];

  return (
    <section className="py-24 bg-slate-950 relative overflow-hidden">
       {/* Background HUD Elements */}
       <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-10 w-32 h-32 border-t-2 border-l-2 border-indigo-500/20 rounded-tl-3xl" />
          <div className="absolute bottom-10 right-10 w-32 h-32 border-b-2 border-r-2 border-purple-500/20 rounded-br-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/5 rounded-full blur-3xl animate-pulse" />
       </div>

       <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
             <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="inline-flex items-center gap-2 px-3 py-1 bg-slate-800 rounded-full border border-slate-700 text-indigo-400 text-xs font-bold tracking-widest uppercase mb-4"
             >
                <Cpu className="w-4 h-4" />
                {t.builder.badge}
             </motion.div>
             <h2 className="text-4xl font-bold text-white mb-4">{t.builder.title}</h2>
             <p className="text-slate-400 max-w-2xl mx-auto">{t.builder.subtitle}</p>
          </div>

          <div className="max-w-4xl mx-auto bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-3xl p-8 md:p-12 shadow-2xl min-h-[500px] flex flex-col relative overflow-hidden">
             
             {/* Progress Bar */}
             {step <= 3 && (
                <div className="flex justify-between mb-12 relative">
                   <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-800 -translate-y-1/2 z-0" />
                   <div 
                     className="absolute top-1/2 left-0 h-1 bg-indigo-600 -translate-y-1/2 z-0 transition-all duration-500" 
                     style={{ width: `${((step - 1) / 2) * 100}%` }}
                   />
                   {[1, 2, 3].map((s) => (
                      <div 
                        key={s}
                        className={`w-10 h-10 rounded-full flex items-center justify-center z-10 border-4 transition-all duration-500 ${
                           s <= step ? 'bg-slate-900 border-indigo-600 text-indigo-400' : 'bg-slate-900 border-slate-700 text-slate-600'
                        } ${s === step ? 'scale-110 shadow-lg shadow-indigo-500/50' : ''}`}
                      >
                         {s < step ? <CheckCircle className="w-5 h-5" /> : s}
                      </div>
                   ))}
                </div>
             )}

             <AnimatePresence mode="wait">
                {step <= 3 ? (
                   <motion.div
                      key={step}
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -50 }}
                      transition={{ duration: 0.3 }}
                      className="flex-1 flex flex-col"
                   >
                      <h3 className="text-2xl font-bold text-white mb-8 text-center">{steps[step - 1].title}</h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                         {steps[step - 1].options.map((opt) => (
                            <button
                               key={opt.id}
                               onClick={() => nextStep(steps[step - 1].key, opt.id)}
                               className={`group relative p-6 rounded-2xl border bg-slate-800/50 hover:bg-slate-800 transition-all duration-300 flex flex-col items-center gap-4 text-center h-full ${opt.border} hover:scale-105`}
                            >
                               <div className={`w-16 h-16 rounded-xl ${opt.bg} flex items-center justify-center mb-2 group-hover:rotate-6 transition-transform`}>
                                  <opt.icon className={`w-8 h-8 ${opt.color}`} />
                               </div>
                               <span className="text-lg font-bold text-slate-200 group-hover:text-white">{opt.label}</span>
                               
                               <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-500 pointer-events-none border-2 ${opt.border.replace('border-', 'border-opacity-50 ')}`} />
                            </button>
                         ))}
                      </div>
                   </motion.div>
                ) : (
                   /* FINAL RESULT CARD - "THE BLUEPRINT" */
                   <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex-1 flex flex-col items-center justify-center text-center relative"
                   >
                      <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/10 to-transparent pointer-events-none" />
                      
                      <div className="relative z-10 mb-8">
                         <div className="w-24 h-24 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6 relative">
                            <div className="absolute inset-0 rounded-full border-t-2 border-indigo-500 animate-spin" />
                            <CheckCircle className="w-10 h-10 text-green-400" />
                         </div>
                         <h3 className="text-3xl font-bold text-white mb-2">{t.builder.result.title}</h3>
                         <div className="text-slate-400 mb-8 font-mono text-sm bg-slate-950 py-2 px-4 rounded border border-slate-800 inline-block">
                            ID: {selections.platform?.toUpperCase()}_{selections.focus?.toUpperCase()}_{selections.scale?.toUpperCase()}_2024
                         </div>

                         <div className="grid grid-cols-3 gap-4 mb-8 max-w-md mx-auto">
                            {Object.entries(selections).map(([key, val]) => {
                                // Map selection IDs back to labels for display if needed, or just display ID
                                const step = steps.find(s => s.key === key);
                                const option = step?.options.find(o => o.id === val);
                                return (
                                   <div key={key} className="bg-slate-800 p-3 rounded-lg border border-slate-700">
                                      <div className="text-xs text-slate-500 uppercase mb-1">{t.builder.steps[key]}</div>
                                      <div className="text-white font-medium text-sm capitalize truncate">{option?.label || val}</div>
                                   </div>
                                )
                            })}
                         </div>

                         <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a href="#contact" className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-indigo-500/30 flex items-center justify-center gap-2">
                               {t.builder.result.cta}
                               <ChevronRight className="w-5 h-5" />
                            </a>
                            <button 
                              onClick={reset}
                              className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold rounded-xl transition-all flex items-center justify-center gap-2"
                            >
                               <RefreshCcw className="w-4 h-4" />
                            </button>
                         </div>
                      </div>
                   </motion.div>
                )}
             </AnimatePresence>
          </div>
       </div>
    </section>
  );
};

export default InteractiveBuilder;