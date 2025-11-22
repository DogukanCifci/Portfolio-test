import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { 
  Code, Database, Globe, Server, Cpu, Smartphone, Cloud, Lock 
} from 'lucide-react';

const TechStack: React.FC = () => {
  const { t } = useLanguage();
  
  const technologies = [
    { name: 'React', icon: Code },
    { name: 'Next.js', icon: Globe },
    { name: 'TypeScript', icon: Code },
    { name: 'Node.js', icon: Server },
    { name: 'Python', icon: Cpu },
    { name: 'AWS', icon: Cloud },
    { name: 'Docker', icon: Server },
    { name: 'React Native', icon: Smartphone },
    { name: 'PostgreSQL', icon: Database },
    { name: 'GraphQL', icon: Globe },
    { name: 'Firebase', icon: Cloud },
    { name: 'Tailwind', icon: Code },
  ];

  // Duplicate list for seamless loop
  const techList = [...technologies, ...technologies];

  return (
    <section className="py-10 bg-slate-950 border-b border-slate-900 overflow-hidden">
       <div className="container mx-auto px-6 mb-6 text-center">
         <p className="text-sm font-medium text-slate-500 tracking-widest uppercase">{t.techStack}</p>
       </div>
       
       <div className="relative flex overflow-x-hidden group">
         <div className="animate-marquee whitespace-nowrap flex items-center gap-16 py-4">
            {techList.map((tech, index) => {
               const Icon = tech.icon;
               return (
                 <div key={index} className="flex items-center gap-3 text-slate-400 group-hover:text-indigo-400 transition-colors">
                    <Icon className="w-6 h-6" />
                    <span className="text-xl font-bold font-mono">{tech.name}</span>
                 </div>
               )
            })}
         </div>
         <div className="absolute top-0 animate-marquee2 whitespace-nowrap flex items-center gap-16 py-4 ml-16">
            {techList.map((tech, index) => {
               const Icon = tech.icon;
               return (
                 <div key={index} className="flex items-center gap-3 text-slate-400 group-hover:text-indigo-400 transition-colors">
                    <Icon className="w-6 h-6" />
                    <span className="text-xl font-bold font-mono">{tech.name}</span>
                 </div>
               )
            })}
         </div>
       </div>
       
       <style>{`
         @keyframes marquee {
           0% { transform: translateX(0); }
           100% { transform: translateX(-100%); }
         }
         @keyframes marquee2 {
           0% { transform: translateX(100%); }
           100% { transform: translateX(0); }
         }
         .animate-marquee {
           animation: marquee 30s linear infinite;
         }
         .animate-marquee2 {
           animation: marquee2 30s linear infinite;
         }
       `}</style>
    </section>
  );
};

export default TechStack;