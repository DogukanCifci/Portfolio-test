import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  MessageSquare, 
  CreditCard, 
  Settings,
  Bell,
  CheckCircle2,
  XCircle,
  Download,
  Check,
  Search,
  MoreVertical,
  Clock,
  Video,
  ArrowUpRight,
  FileText,
  ToggleRight
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const ProductShowcase: React.FC = () => {
  const { t, dir } = useLanguage();
  const [activeTab, setActiveTab] = useState('overview');

  // Content Renderers for each Tab
  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewView t={t} />;
      case 'clients':
        return <ClientsView />;
      case 'appointments':
        return <AppointmentsView />;
      case 'messages':
        return <MessagesView />;
      case 'finance':
        return <FinanceView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <OverviewView t={t} />;
    }
  };

  return (
    <section id="products" className="py-32 bg-slate-950 relative overflow-hidden">
      {/* Background Glows */}
      <div className={`absolute top-1/2 ${dir === 'rtl' ? 'left-0 translate-x-[-33%]' : 'right-0 translate-x-1/3'} -translate-y-1/2 w-[800px] h-[800px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none`} />
      <div className={`absolute bottom-0 ${dir === 'rtl' ? 'right-0 translate-x-[33%]' : 'left-0 -translate-x-1/3'} translate-y-1/3 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none`} />

      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          
          {/* Content Side */}
          <div className="lg:w-5/12 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-2 mb-6">
                <span className="w-12 h-[1px] bg-indigo-500"></span>
                <span className="text-indigo-400 font-medium tracking-widest text-sm uppercase">{t.product.badge}</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                {t.product.title} <span className="text-indigo-500">Pro</span>
              </h2>
              
              <p className="text-slate-400 text-lg mb-10 leading-relaxed">
                {t.product.subtitle.split('**').map((part: string, i: number) => 
                   i % 2 === 1 ? <strong key={i} className="text-slate-200">{part}</strong> : part
                )}
              </p>

              <div className="space-y-8">
                {t.product.features.map((feature: any, idx: number) => (
                  <div key={idx} className="flex gap-5">
                    <div className="mt-1 relative">
                      <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30">
                        <Check className="w-4 h-4 text-indigo-400" />
                      </div>
                      {idx !== t.product.features.length - 1 && (
                        <div className="absolute top-8 left-1/2 w-[1px] h-12 bg-slate-800 -translate-x-1/2" />
                      )}
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-lg">{feature.title}</h3>
                      <p className="text-slate-400 mt-1">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 pt-10 border-t border-slate-800">
                <button className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold transition-all shadow-lg shadow-indigo-600/20 w-full sm:w-auto">
                  {t.product.demoBtn}
                </button>
              </div>
            </motion.div>
          </div>

          {/* Visual Side - High Fidelity Mockup */}
          <div className="lg:w-7/12 w-full order-1 lg:order-2 relative perspective-1000">
            <motion.div
              initial={{ opacity: 0, rotateY: 15, x: 50 }}
              whileInView={{ opacity: 1, rotateY: 0, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="bg-slate-900 rounded-2xl border border-slate-700 shadow-2xl overflow-hidden ring-1 ring-white/10 relative z-10 h-[600px] flex flex-col"
              dir={dir} 
            >
              {/* App Window Header */}
              <div className="h-12 bg-slate-950 border-b border-slate-800 flex items-center px-4 gap-4 shrink-0" dir="ltr">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <div className="flex-1 bg-slate-900 h-8 rounded-md flex items-center px-3 text-xs text-slate-500 max-w-md mx-auto font-mono border border-slate-800">
                  <span className="text-green-500 mr-2">🔒</span> app.coachmaster.com/{activeTab}
                </div>
              </div>

              {/* App Body */}
              <div className="flex flex-1 overflow-hidden bg-slate-900 text-slate-300 font-sans text-sm">
                
                {/* Sidebar */}
                <div className="w-20 md:w-60 border-r border-slate-800 p-4 flex flex-col gap-2 bg-slate-950/50">
                  <div className="flex items-center gap-3 px-2 mb-6 text-white">
                    <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shrink-0">
                      <span className="font-bold">C</span>
                    </div>
                    <span className="font-bold text-lg hidden md:block">{t.product.title}</span>
                  </div>

                  <NavButton 
                    icon={LayoutDashboard} 
                    label={t.product.mockup.overview} 
                    active={activeTab === 'overview'} 
                    onClick={() => setActiveTab('overview')}
                  />
                  <NavButton 
                    icon={Users} 
                    label={t.product.mockup.clients} 
                    active={activeTab === 'clients'} 
                    onClick={() => setActiveTab('clients')}
                  />
                  <NavButton 
                    icon={Calendar} 
                    label={t.product.mockup.appointments} 
                    badge="3" 
                    active={activeTab === 'appointments'} 
                    onClick={() => setActiveTab('appointments')}
                  />
                  <NavButton 
                    icon={MessageSquare} 
                    label={t.product.mockup.messages} 
                    badge="5" 
                    active={activeTab === 'messages'} 
                    onClick={() => setActiveTab('messages')}
                  />
                  <NavButton 
                    icon={CreditCard} 
                    label={t.product.mockup.finance} 
                    active={activeTab === 'finance'} 
                    onClick={() => setActiveTab('finance')}
                  />
                  <div className="mt-auto">
                     <NavButton 
                        icon={Settings} 
                        label={t.product.mockup.settings} 
                        active={activeTab === 'settings'} 
                        onClick={() => setActiveTab('settings')}
                      />
                  </div>
                </div>

                {/* Main View Container */}
                <div className="flex-1 flex flex-col overflow-hidden bg-slate-900">
                  {/* Top Bar */}
                  <div className="h-16 border-b border-slate-800 flex items-center justify-between px-8 bg-slate-900/50 backdrop-blur shrink-0">
                    <h2 className="text-white font-semibold text-lg capitalize">{activeTab === 'overview' ? `${t.product.mockup.welcome} 👋` : t.product.mockup[activeTab]}</h2>
                    <div className="flex items-center gap-4">
                       <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center relative hover:bg-slate-700 cursor-pointer transition">
                          <Bell className="w-5 h-5 text-slate-400" />
                          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-slate-800"></span>
                       </div>
                       <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 border-2 border-slate-700"></div>
                    </div>
                  </div>

                  {/* Dynamic Content Area */}
                  <div className="flex-1 overflow-y-auto p-8 relative">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="h-full"
                      >
                        {renderContent()}
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </motion.div>
            
            {/* Floating Decor Element - Only shows on Overview */}
            <AnimatePresence>
              {activeTab === 'overview' && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ y: { duration: 4, repeat: Infinity }, opacity: { duration: 0.3 } }}
                  className={`absolute ${dir === 'rtl' ? '-left-10' : '-right-10'} top-20 bg-slate-800 p-4 rounded-xl border border-slate-700 shadow-xl z-20 hidden lg:block`}
                >
                  <div className="flex items-center gap-3">
                      <div className="bg-green-500/20 p-2 rounded-lg">
                        <CheckCircle2 className="text-green-400 w-6 h-6" />
                      </div>
                      <div>
                        <div className="text-xs text-slate-400">{t.product.mockup.invoiceCreated}</div>
                        <div className="text-sm font-bold text-white">INV-2024-001</div>
                      </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};

/* --- Sub-Components for Views --- */

const OverviewView = ({ t }: { t: any }) => (
  <div className="space-y-6">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <StatCard title={t.product.mockup.activeClients} value="24" trend="+2" />
      <StatCard title={t.product.mockup.monthlyEarnings} value="€ 3.250" trend="+12%" highlight />
      <StatCard title={t.product.mockup.pendingAppointments} value="3" alertText={t.product.mockup.waitingAction} alert />
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-slate-800/50 rounded-xl border border-slate-700 p-5">
        <div className="flex justify-between items-center mb-4">
           <h3 className="text-white font-medium flex items-center gap-2">
             <Calendar className="w-4 h-4 text-indigo-400" /> {t.product.mockup.requests}
           </h3>
           <span className="text-xs bg-indigo-500/20 text-indigo-300 px-2 py-1 rounded">1</span>
        </div>
        <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-800/50 hover:border-indigo-500/30 transition-colors">
          <div className="flex items-center justify-between mb-3">
             <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-white">AK</div>
               <div>
                 <div className="text-white font-medium">Ahmet Kaya</div>
                 <div className="text-xs text-slate-400">Python 101</div>
               </div>
             </div>
             <div className="text-end">
               <div className="text-white text-sm font-bold">14 Oct</div>
               <div className="text-xs text-slate-400">15:00 - 16:00</div>
             </div>
          </div>
          <div className="flex gap-2 mt-2">
             <button className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white text-xs py-2 rounded font-medium transition flex items-center justify-center gap-1"><CheckCircle2 className="w-3 h-3" /> {t.product.mockup.approve}</button>
             <button className="flex-1 bg-slate-700 hover:bg-slate-600 text-slate-300 text-xs py-2 rounded font-medium transition flex items-center justify-center gap-1"><XCircle className="w-3 h-3" /> {t.product.mockup.decline}</button>
          </div>
        </div>
      </div>
      <div className="bg-slate-800/50 rounded-xl border border-slate-700 p-5 flex flex-col">
         <div className="flex justify-between items-center mb-4">
           <h3 className="text-white font-medium flex items-center gap-2"><MessageSquare className="w-4 h-4 text-green-400" /> {t.product.mockup.lastMessages}</h3>
        </div>
        <div className="flex-1 space-y-4">
          <div className="flex gap-3">
             <div className="w-8 h-8 rounded-full bg-purple-900/50 border border-purple-500/30 text-purple-300 flex items-center justify-center text-xs shrink-0">MY</div>
             <div className="bg-slate-700/50 rounded-2xl rounded-tl-none p-3 border border-slate-600/50">
                <p className="text-xs text-slate-300 mb-2">PayPal...</p>
                <div className="bg-slate-900 rounded-lg p-2 border border-green-900/50 flex items-center justify-between gap-3">
                   <div className="flex items-center gap-2">
                      <div className="bg-white p-1 rounded w-8 h-5 flex items-center justify-center"><span className="text-[8px] font-bold text-blue-800 italic">PayPal</span></div>
                      <div className="text-xs"><div className="text-white font-bold">€ 150.00</div></div>
                   </div>
                   <button className="text-[10px] bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 px-2 py-1 rounded flex items-center gap-1"><Download className="w-3 h-3" /> PDF</button>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const ClientsView = () => (
  <div className="space-y-4">
    <div className="flex items-center gap-2 bg-slate-800/50 p-3 rounded-lg border border-slate-700 mb-4">
      <Search className="w-4 h-4 text-slate-400" />
      <input type="text" placeholder="Search clients..." className="bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none w-full" />
    </div>
    {[
      { name: 'Ahmet Kaya', course: 'Python 101', progress: 75, status: 'Active' },
      { name: 'Zeynep Demir', course: 'React Native', progress: 30, status: 'Pending' },
      { name: 'Mehmet Yılmaz', course: 'AWS Cloud', progress: 90, status: 'Active' },
      { name: 'Elif Yıldız', course: 'UI Design', progress: 15, status: 'Inactive' },
    ].map((client, i) => (
      <div key={i} className="flex items-center justify-between p-4 bg-slate-800/30 hover:bg-slate-800 border border-slate-700/50 rounded-xl transition-colors">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center text-indigo-300 font-bold text-xs border border-indigo-500/30">
            {client.name.charAt(0)}
          </div>
          <div>
            <div className="text-white font-medium text-sm">{client.name}</div>
            <div className="text-slate-500 text-xs">{client.course}</div>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden sm:block w-24">
            <div className="text-xs text-right text-slate-400 mb-1">{client.progress}%</div>
            <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-indigo-500" style={{ width: `${client.progress}%` }} />
            </div>
          </div>
          <div className={`text-xs px-2 py-1 rounded border ${
            client.status === 'Active' ? 'bg-green-500/10 text-green-400 border-green-500/20' : 
            client.status === 'Pending' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' :
            'bg-slate-500/10 text-slate-400 border-slate-500/20'
          }`}>
            {client.status}
          </div>
          <MoreVertical className="w-4 h-4 text-slate-500 cursor-pointer" />
        </div>
      </div>
    ))}
  </div>
);

const AppointmentsView = () => (
  <div className="space-y-4">
    <div className="flex justify-between items-center mb-2">
      <h3 className="text-white font-bold">Upcoming Sessions</h3>
      <button className="text-xs bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded-lg transition-colors">+ New</button>
    </div>
    {[
      { date: 'Today', time: '14:00', title: 'Python Basics Review', with: 'Ahmet Kaya', type: 'Video' },
      { date: 'Tomorrow', time: '10:00', title: 'Project Architecture', with: 'Team Lead', type: 'Voice' },
      { date: 'Oct 24', time: '15:30', title: 'Career Mentoring', with: 'Selin B.', type: 'Video' },
    ].map((apt, i) => (
      <div key={i} className="flex gap-4 p-4 bg-slate-800/30 border border-slate-700 rounded-xl">
        <div className="flex flex-col items-center justify-center px-3 bg-slate-800 rounded-lg border border-slate-700/50 min-w-[70px]">
           <div className="text-slate-400 text-[10px] uppercase tracking-wide font-bold">{apt.date}</div>
           <div className="text-white font-bold text-lg">{apt.time}</div>
        </div>
        <div className="flex-1 flex flex-col justify-center">
           <div className="text-white font-bold text-sm mb-1">{apt.title}</div>
           <div className="flex items-center gap-2 text-xs text-slate-400">
              <span>with {apt.with}</span>
              <span className="w-1 h-1 rounded-full bg-slate-600" />
              <span className="flex items-center gap-1">{apt.type === 'Video' ? <Video className="w-3 h-3" /> : <Clock className="w-3 h-3" />} {apt.type}</span>
           </div>
        </div>
        <div className="flex items-center">
           <button className="bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 px-3 py-2 rounded-lg text-xs font-bold transition-colors">
             Join
           </button>
        </div>
      </div>
    ))}
  </div>
);

const MessagesView = () => (
  <div className="flex flex-col h-full gap-4">
     {/* Chat History */}
     <div className="flex-1 space-y-4 overflow-y-auto pr-2">
        <div className="flex gap-3">
           <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400 text-xs font-bold">MY</div>
           <div className="bg-slate-800 border border-slate-700 rounded-2xl rounded-tl-none p-3 max-w-[80%]">
              <p className="text-slate-300 text-sm">Hello coach! Can we reschedule our Tuesday meeting?</p>
              <span className="text-[10px] text-slate-500 mt-1 block">10:30 AM</span>
           </div>
        </div>
        <div className="flex gap-3 flex-row-reverse">
           <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 text-xs font-bold">Me</div>
           <div className="bg-indigo-600/20 border border-indigo-500/30 rounded-2xl rounded-tr-none p-3 max-w-[80%]">
              <p className="text-white text-sm">Hi Mehmet! Sure, I have a slot open on Wednesday at 2 PM.</p>
              <span className="text-[10px] text-indigo-300 mt-1 block">10:35 AM</span>
           </div>
        </div>
        <div className="flex gap-3">
           <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400 text-xs font-bold">MY</div>
           <div className="bg-slate-800 border border-slate-700 rounded-2xl rounded-tl-none p-3 max-w-[80%]">
              <p className="text-slate-300 text-sm">Wednesday works perfectly. Thanks!</p>
           </div>
        </div>
     </div>
     {/* Input Area */}
     <div className="mt-auto relative">
        <input type="text" placeholder="Type a message..." className="w-full bg-slate-800/50 border border-slate-700 rounded-xl pl-4 pr-10 py-3 text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors" />
        <SendButton />
     </div>
  </div>
);

const FinanceView = () => (
  <div className="space-y-6">
     <div className="grid grid-cols-2 gap-4">
        <div className="bg-slate-800/50 border border-slate-700 p-4 rounded-xl">
           <div className="text-slate-400 text-xs mb-1">Total Revenue</div>
           <div className="text-2xl font-bold text-white">€ 12,450</div>
           <div className="text-green-400 text-xs flex items-center gap-1 mt-1"><ArrowUpRight className="w-3 h-3" /> +15% this month</div>
        </div>
        <div className="bg-slate-800/50 border border-slate-700 p-4 rounded-xl">
           <div className="text-slate-400 text-xs mb-1">Pending Invoices</div>
           <div className="text-2xl font-bold text-white">€ 850</div>
           <div className="text-yellow-400 text-xs mt-1">3 invoices open</div>
        </div>
     </div>

     <div>
        <h3 className="text-white font-bold text-sm mb-3">Recent Transactions</h3>
        <div className="space-y-3">
           {[
             { id: 'INV-001', client: 'Ahmet Kaya', amount: '150.00', status: 'Paid', date: 'Oct 12' },
             { id: 'INV-002', client: 'Global Corp', amount: '1,200.00', status: 'Pending', date: 'Oct 10' },
             { id: 'INV-003', client: 'Elif Y.', amount: '75.00', status: 'Paid', date: 'Oct 08' },
           ].map((inv, i) => (
             <div key={i} className="flex items-center justify-between p-3 bg-slate-800/30 border border-slate-700/50 rounded-lg">
                <div className="flex items-center gap-3">
                   <div className="p-2 bg-indigo-500/10 rounded text-indigo-400"><FileText className="w-4 h-4" /></div>
                   <div>
                      <div className="text-white text-xs font-bold">{inv.client}</div>
                      <div className="text-slate-500 text-[10px]">{inv.id} • {inv.date}</div>
                   </div>
                </div>
                <div className="text-right">
                   <div className="text-white text-sm font-bold">€ {inv.amount}</div>
                   <div className={`text-[10px] ${inv.status === 'Paid' ? 'text-green-400' : 'text-yellow-400'}`}>{inv.status}</div>
                </div>
             </div>
           ))}
        </div>
     </div>
  </div>
);

const SettingsView = () => (
  <div className="space-y-6">
     <div className="flex items-center gap-4 mb-6">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 p-0.5">
           <img src="https://picsum.photos/200" alt="Profile" className="w-full h-full rounded-full object-cover border-2 border-slate-900" />
        </div>
        <div>
           <h3 className="text-white font-bold text-lg">Ali Coach</h3>
           <p className="text-slate-400 text-xs">Pro Plan • Exp. 2025</p>
        </div>
        <button className="ml-auto text-xs border border-slate-600 text-slate-300 px-3 py-1.5 rounded hover:bg-slate-800 transition">Edit</button>
     </div>

     <div className="space-y-4">
        {[
           { label: 'Email Notifications', desc: 'Receive daily summaries', checked: true },
           { label: 'SMS Alerts', desc: 'For urgent schedule changes', checked: false },
           { label: 'Public Profile', desc: 'Visible in search results', checked: true },
           { label: 'Auto-Confirm', desc: 'Automatically accept bookings', checked: false },
        ].map((setting, i) => (
           <div key={i} className="flex items-center justify-between p-3 bg-slate-800/30 border border-slate-700/50 rounded-lg">
              <div>
                 <div className="text-white text-sm font-medium">{setting.label}</div>
                 <div className="text-slate-500 text-xs">{setting.desc}</div>
              </div>
              <div className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${setting.checked ? 'bg-indigo-500' : 'bg-slate-700'}`}>
                 <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${setting.checked ? 'left-6' : 'left-1'}`} />
              </div>
           </div>
        ))}
     </div>
  </div>
);

const SendButton = () => (
   <button className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white hover:bg-indigo-500 transition-colors">
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" /></svg>
   </button>
)

const NavButton = ({ icon: Icon, label, active, badge, onClick }: any) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-all group ${active ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'text-slate-400 hover:bg-slate-900 hover:text-white'}`}
  >
    <div className="flex items-center gap-3">
      <Icon className={`w-4 h-4 ${active ? 'text-white' : 'text-slate-500 group-hover:text-white'}`} />
      <span className="text-sm font-medium hidden md:block">{label}</span>
    </div>
    {badge && <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded hidden md:block ${active ? 'bg-indigo-500 text-white' : 'bg-slate-800 text-slate-400'}`}>{badge}</span>}
  </button>
);

const StatCard = ({ title, value, trend, highlight, alert, alertText }: any) => (
  <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 flex flex-col justify-between">
     <div className="text-xs text-slate-400 mb-1">{title}</div>
     <div className="flex justify-between items-end">
        <div className={`text-xl font-bold ${highlight ? 'text-green-400' : 'text-white'}`}>{value}</div>
        {trend && <div className="text-xs text-green-500 bg-green-500/10 px-1.5 py-0.5 rounded">{trend}</div>}
        {alert && <div className="text-xs text-indigo-300 bg-indigo-500/20 px-2 py-1 rounded animate-pulse">{alertText}</div>}
     </div>
  </div>
);

export default ProductShowcase;
