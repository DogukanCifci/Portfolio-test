import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Activity, Users, CheckCircle2, Clock, MoreHorizontal, Wallet } from 'lucide-react';
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { useLanguage } from '../context/LanguageContext';

const chartData = [
  { name: 'Mon', profit: 4000, revenue: 2400 },
  { name: 'Tue', profit: 3000, revenue: 1398 },
  { name: 'Wed', profit: 2000, revenue: 9800 },
  { name: 'Thu', profit: 2780, revenue: 3908 },
  { name: 'Fri', profit: 1890, revenue: 4800 },
  { name: 'Sat', profit: 2390, revenue: 3800 },
  { name: 'Sun', profit: 3490, revenue: 4300 },
];

const Analytics3D: React.FC = () => {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Gentle rotation limits
    const rotateX = ((y - centerY) / centerY) * -8; 
    const rotateY = ((x - centerX) / centerX) * 8;

    setRotation({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 });
  };

  return (
    <section className="py-32 bg-slate-950 overflow-hidden perspective-2000 relative">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none translate-x-1/3 -translate-y-1/4" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none -translate-x-1/3 translate-y-1/4" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          
          {/* Text Content */}
          <div className="lg:w-5/12 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-400 text-xs font-bold tracking-widest uppercase mb-6"
            >
              <Activity className="w-4 h-4" />
              {t.analytics.badge}
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight"
            >
              {t.analytics.title}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-slate-400 text-lg mb-8 leading-relaxed"
            >
              {t.analytics.subtitle}
            </motion.p>
            
            <div className="space-y-4">
              {t.analytics.stats.map((stat: any, idx: number) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + (idx * 0.1) }}
                  className="group flex items-center gap-4 p-4 bg-slate-900/50 border border-slate-800 rounded-xl hover:bg-slate-800/80 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center group-hover:bg-indigo-500/20 transition-colors">
                     {idx === 0 ? <Users className="text-indigo-400 w-5 h-5" /> : 
                      idx === 1 ? <TrendingUp className="text-green-400 w-5 h-5" /> : 
                      <Activity className="text-blue-400 w-5 h-5" />}
                  </div>
                  <div>
                    <div className="text-slate-400 text-sm font-medium">{stat.label}</div>
                    <div className="text-xl font-bold text-white">{stat.value}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* 3D Dashboard Container */}
          <div 
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="lg:w-7/12 w-full h-[600px] relative flex items-center justify-center perspective-1000 order-1 lg:order-2"
          >
            <motion.div
              style={{
                rotateX: rotation.x,
                rotateY: rotation.y,
              }}
              animate={{
                rotateX: rotation.x,
                rotateY: rotation.y,
              }}
              transition={{ type: "spring", stiffness: 150, damping: 20 }}
              className="relative w-full max-w-xl transform-style-3d"
            >
              {/* Main Dashboard Card */}
              <div className="bg-[#0f172a] border border-indigo-500/30 rounded-2xl p-6 shadow-[0_0_50px_-10px_rgba(79,70,229,0.3)] transform-style-3d relative z-10">
                 {/* Card Header */}
                 <div className="flex items-center justify-between mb-6 border-b border-slate-800 pb-4">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
                            <Activity className="text-white w-5 h-5" />
                        </div>
                        <div>
                            <h3 className="text-white font-bold text-sm">Company Performance</h3>
                            <p className="text-slate-500 text-xs">Real-time overview</p>
                        </div>
                    </div>
                    <button className="text-slate-400 hover:text-white"><MoreHorizontal className="w-5 h-5" /></button>
                 </div>

                 {/* Main Chart */}
                 <div className="h-[200px] w-full mb-6 relative">
                    <div className="absolute top-0 right-0 flex gap-4 text-xs">
                        <div className="flex items-center gap-1 text-slate-400"><div className="w-2 h-2 rounded-full bg-indigo-500"></div>Profit</div>
                        <div className="flex items-center gap-1 text-slate-400"><div className="w-2 h-2 rounded-full bg-purple-500"></div>Revenue</div>
                    </div>
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={chartData}>
                            <defs>
                                <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                                </linearGradient>
                                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3}/>
                                    <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                            <XAxis dataKey="name" stroke="#475569" fontSize={10} tickLine={false} axisLine={false} />
                            <Tooltip 
                                contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px', color: '#fff' }}
                                itemStyle={{ fontSize: '12px' }}
                            />
                            <Area type="monotone" dataKey="profit" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorProfit)" />
                            <Area type="monotone" dataKey="revenue" stroke="#a855f7" strokeWidth={2} fillOpacity={1} fill="url(#colorRevenue)" />
                        </AreaChart>
                    </ResponsiveContainer>
                 </div>

                 {/* Bottom Metrics */}
                 <div className="grid grid-cols-3 gap-4">
                    <div className="p-3 rounded-xl bg-slate-800/50 border border-slate-700/50">
                        <div className="text-xs text-slate-400 mb-1">Total Sales</div>
                        <div className="text-lg font-bold text-white flex items-center gap-1">
                            $84.2k <span className="text-[10px] text-green-400 bg-green-500/10 px-1 rounded">+12%</span>
                        </div>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-800/50 border border-slate-700/50">
                        <div className="text-xs text-slate-400 mb-1">Active Users</div>
                        <div className="text-lg font-bold text-white flex items-center gap-1">
                            2.4k <span className="text-[10px] text-green-400 bg-green-500/10 px-1 rounded">+8%</span>
                        </div>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-800/50 border border-slate-700/50">
                        <div className="text-xs text-slate-400 mb-1">Conversion</div>
                        <div className="text-lg font-bold text-white flex items-center gap-1">
                            4.2% <span className="text-[10px] text-red-400 bg-red-500/10 px-1 rounded">-1%</span>
                        </div>
                    </div>
                 </div>
              </div>

              {/* Floating Card 1 - Top Right */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-12 -right-12 w-48 bg-[#1e293b]/90 backdrop-blur-xl p-4 rounded-xl border border-indigo-500/20 shadow-xl z-20 transform translate-z-12"
                style={{ transform: 'translateZ(50px)' }}
              >
                  <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 bg-green-500/20 rounded-lg text-green-400"><Wallet className="w-4 h-4" /></div>
                      <div>
                          <div className="text-[10px] text-slate-400 uppercase tracking-wider">Revenue</div>
                          <div className="text-sm font-bold text-white">$12,450</div>
                      </div>
                  </div>
                  <div className="h-1.5 w-full bg-slate-700 rounded-full overflow-hidden">
                      <div className="h-full bg-green-500 w-[75%]"></div>
                  </div>
              </motion.div>

              {/* Floating Card 2 - Left Side */}
              <motion.div 
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute top-20 -left-16 w-40 bg-[#1e293b]/90 backdrop-blur-xl p-4 rounded-xl border border-purple-500/20 shadow-xl z-20"
                style={{ transform: 'translateZ(30px)' }}
              >
                  <div className="text-xs text-slate-400 mb-2 flex justify-between">
                      <span>Project Status</span>
                      <span className="text-purple-400 font-bold">85%</span>
                  </div>
                  <div className="space-y-2">
                      <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-3 h-3 text-green-400" />
                          <span className="text-[10px] text-slate-300">Mobile App</span>
                      </div>
                      <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-3 h-3 text-green-400" />
                          <span className="text-[10px] text-slate-300">Web Platform</span>
                      </div>
                      <div className="flex items-center gap-2">
                          <Clock className="w-3 h-3 text-yellow-400" />
                          <span className="text-[10px] text-slate-300">Marketing</span>
                      </div>
                  </div>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Analytics3D;