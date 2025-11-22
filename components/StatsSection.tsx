import React, { useState, useRef } from 'react';
import { AreaChart, Area, XAxis, CartesianGrid, Tooltip, ResponsiveContainer, YAxis } from 'recharts';
import { Database, Shield, Cpu, Activity, ScanLine } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';

const data = [
  { name: '00:00', value: 400 },
  { name: '04:00', value: 300 },
  { name: '08:00', value: 600 },
  { name: '12:00', value: 800 },
  { name: '16:00', value: 700 },
  { name: '20:00', value: 1100 },
  { name: '23:59', value: 1300 },
];

const StatsSection: React.FC = () => {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!sectionRef.current) return;

    const rect = sectionRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // More pronounced rotation
    const rotateX = (y - centerY) / 25; 
    const rotateY = (centerX - x) / 25;

    setRotate({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  return (
    <section 
        ref={sectionRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="py-32 bg-[#020617] relative overflow-hidden perspective-[2000px]"
    >
        {/* Background Glow & Grid */}
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-blue-900/10 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            {/* Left Text */}
            <div className="order-2 lg:order-1">
                 <RevealOnScroll>
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 text-blue-400 text-xs font-bold rounded-full mb-6 border border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                        <ScanLine size={14} className="animate-pulse" />
                        <span>3D X-RAY ANALİZ</span>
                    </div>
                    <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight leading-tight">
                        İşletmenizin <br/>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-brand-400 animate-shimmer bg-[length:200%_100%]">
                            Röntgenini Çekin
                        </span>
                    </h2>
                    <p className="text-gray-400 text-lg mb-10 leading-relaxed">
                        Geleneksel raporlar geçmişi gösterir. Nexus Digital ile işletmenizin kalp atışlarını anlık izleyin. 
                        Derinlemesine veri analizi ve yapay zeka öngörüleri ile geleceği bugünden görün.
                    </p>
                 </RevealOnScroll>
                 
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                        { title: "Real-Time Monitoring", icon: Activity, desc: "Milisaniyelik veri akışı takibi." },
                        { title: "Database Security", icon: Database, desc: "Askeri düzeyde şifreleme." },
                        { title: "Auto-Scaling", icon: Cpu, desc: "Trafiğe göre otomatik kaynak yönetimi." },
                        { title: "Zero Downtime", icon: Shield, desc: "%99.99 uptime garantisi." }
                    ].map((item, i) => (
                        <RevealOnScroll key={i} delay={i * 100}>
                            <div className="group p-5 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-blue-500/30 hover:bg-blue-500/[0.05] transition-all duration-300">
                                <item.icon className="w-6 h-6 text-blue-400 mb-3 group-hover:scale-110 transition-transform" />
                                <h4 className="text-white font-bold text-sm mb-1 group-hover:text-blue-200 transition-colors">{item.title}</h4>
                                <p className="text-gray-500 text-xs">{item.desc}</p>
                            </div>
                        </RevealOnScroll>
                    ))}
                 </div>
            </div>

            {/* Right Charts - Interactive 3D with Scanning Effect */}
            <div className="order-1 lg:order-2 relative perspective-[1000px] flex justify-center z-10">
                <div 
                    style={{
                        transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg) scale3d(1, 1, 1)`,
                        transition: 'transform 0.1s ease-out',
                        transformStyle: 'preserve-3d'
                    }}
                    className="relative w-full max-w-lg bg-[#0B0F17]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-1 shadow-[0_0_100px_-20px_rgba(59,130,246,0.3)] transform-gpu group"
                >
                    {/* Holographic Grid Overlay */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.05)_1px,transparent_1px)] bg-[size:20px_20px] rounded-3xl pointer-events-none z-0"></div>
                    
                    {/* Scanning Laser Beam */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-400 to-transparent opacity-50 blur-sm animate-scan z-20 pointer-events-none"></div>
                    <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-blue-500/10 to-transparent animate-scan z-20 pointer-events-none"></div>

                    {/* Corner Brackets (HUD Style) */}
                    <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-blue-500/50 rounded-tl-lg"></div>
                    <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-blue-500/50 rounded-tr-lg"></div>
                    <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-blue-500/50 rounded-bl-lg"></div>
                    <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-blue-500/50 rounded-br-lg"></div>

                    {/* Content Container */}
                    <div className="bg-[#0B0F17] rounded-[20px] p-6 relative z-10 h-full overflow-hidden m-[1px]">
                        
                         {/* Floating Card - Popout Effect */}
                        <div 
                            className="absolute -top-4 -right-4 bg-[#151925]/90 backdrop-blur-md p-4 rounded-xl shadow-2xl border border-blue-500/20 z-30 animate-float"
                            style={{ transform: `translateZ(80px)` }}
                        >
                            <div className="flex items-center justify-between gap-4 mb-2">
                                <div className="text-[10px] font-mono text-blue-300 uppercase tracking-wider">Canlı Kullanıcı</div>
                                <div className="flex items-center gap-1.5">
                                    <span className="relative flex h-2 w-2">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                                    </span>
                                    <span className="text-[10px] font-bold text-green-400">ONLINE</span>
                                </div>
                            </div>
                            <div className="text-3xl font-bold text-white tabular-nums tracking-tight">1,284</div>
                            <div className="text-[10px] text-gray-400 mt-1">Anlık veri akışı: Stabil</div>
                        </div>

                        {/* Main Chart Area */}
                        <div className="mb-8" style={{ transform: 'translateZ(40px)' }}>
                            <div className="flex justify-between items-end mb-6">
                                <div>
                                    <h3 className="text-gray-400 text-xs font-mono uppercase tracking-wider mb-1">Toplam Gelir Artışı</h3>
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-2xl font-bold text-white">$124,500</span>
                                        <span className="text-green-400 text-xs font-bold px-2 py-0.5 bg-green-500/10 rounded-full border border-green-500/20">+24.5%</span>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="h-[220px] w-full -ml-2">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={data}>
                                        <defs>
                                            <linearGradient id="colorValBlue" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4}/>
                                                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                        <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} dy={10} />
                                        <YAxis stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(value) => `${value/100}k`} />
                                        <Tooltip 
                                            contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', color: '#fff', fontSize: '12px' }}
                                            itemStyle={{ color: '#60a5fa' }}
                                        />
                                        <Area 
                                            type="monotone" 
                                            dataKey="value" 
                                            stroke="#3b82f6" 
                                            strokeWidth={3} 
                                            fillOpacity={1} 
                                            fill="url(#colorValBlue)" 
                                            animationDuration={2000}
                                        />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Secondary Metrics with Glass Effect */}
                        <div className="grid grid-cols-2 gap-4" style={{ transform: 'translateZ(20px)' }}>
                            <div className="bg-white/[0.03] rounded-xl p-4 border border-white/5 relative overflow-hidden">
                                <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                <div className="flex justify-between items-start mb-2">
                                    <span className="text-[10px] text-gray-500 font-mono uppercase">Storage</span>
                                    <Database size={12} className="text-blue-400" />
                                </div>
                                <div className="text-lg font-bold text-white">45 TB</div>
                                <div className="w-full bg-gray-800 h-1 mt-3 rounded-full overflow-hidden">
                                    <div className="bg-blue-500 w-[70%] h-full shadow-[0_0_10px_#3b82f6]"></div>
                                </div>
                            </div>

                            <div className="bg-white/[0.03] rounded-xl p-4 border border-white/5 relative overflow-hidden">
                                <div className="absolute inset-0 bg-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                <div className="flex justify-between items-start mb-2">
                                    <span className="text-[10px] text-gray-500 font-mono uppercase">Server Load</span>
                                    <Cpu size={12} className="text-purple-400" />
                                </div>
                                <div className="flex items-center justify-between mt-1">
                                    <div className="text-lg font-bold text-white">12%</div>
                                    <div className="relative w-6 h-6">
                                        <div className="absolute inset-0 border-2 border-gray-700 rounded-full"></div>
                                        <div className="absolute inset-0 border-2 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
                                    </div>
                                </div>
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

export default StatsSection;