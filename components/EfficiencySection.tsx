import React from 'react';
import { FileSpreadsheet, AlertOctagon, Activity } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const EfficiencySection: React.FC = () => {
  const { t } = useLanguage();
  
  return (
    <section className="py-24 bg-gradient-to-b from-dark-bg to-[#0a0a12] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 text-red-400 text-xs font-medium mb-6">
              <AlertOctagon size={14} />
              {t.efficiency.tag}
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              {t.efficiency.title}
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              {t.efficiency.desc}
            </p>

            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="text-3xl font-bold text-brand-400 mb-1">{t.efficiency.stats.time.val}</div>
                <div className="text-sm font-medium text-white">{t.efficiency.stats.time.label}</div>
                <div className="text-xs text-gray-500">{t.efficiency.stats.time.sub}</div>
              </div>
              <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="text-3xl font-bold text-green-400 mb-1">{t.efficiency.stats.error.val}</div>
                <div className="text-sm font-medium text-white">{t.efficiency.stats.error.label}</div>
                <div className="text-xs text-gray-500">{t.efficiency.stats.error.sub}</div>
              </div>
            </div>

            <button className="bg-white text-black px-6 py-3 rounded-lg font-medium text-sm hover:bg-gray-200 transition-colors">
              {t.efficiency.btn} →
            </button>
          </div>

          {/* Right UI Mockup */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-brand-500 to-blue-600 rounded-[2rem] blur-2xl opacity-20"></div>
            <div className="relative bg-[#111] border border-white/10 rounded-2xl p-6 shadow-2xl">
              {/* Mock Header */}
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/5">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <div className="text-xs text-gray-500 font-mono">system_monitor.exe</div>
              </div>

              {/* Mock Content */}
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/5">
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-red-500/20 rounded-lg text-red-400">
                      <FileSpreadsheet size={20} />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-white">{t.efficiency.mockup.oldMethod}</div>
                      <div className="text-xs text-gray-500">{t.efficiency.mockup.manualInput}</div>
                    </div>
                  </div>
                  <span className="text-red-400 text-xs">- 4 Hours/Day</span>
                </div>

                <div className="flex items-center justify-between p-4 bg-brand-500/20 rounded-lg border border-brand-500/30">
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-brand-500 rounded-lg text-white">
                      <Activity size={20} />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-white">{t.efficiency.mockup.systemActive}</div>
                      <div className="text-xs text-brand-200">{t.efficiency.mockup.autoSync}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
                    </span>
                    <span className="text-brand-400 text-xs font-bold">Active</span>
                  </div>
                </div>

                 {/* Progress Bar */}
                 <div className="mt-6">
                    <div className="flex justify-between text-xs text-gray-400 mb-2">
                        <span>Optimization</span>
                        <span>75%</span>
                    </div>
                    <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-brand-500 to-blue-500 w-[75%]"></div>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EfficiencySection;