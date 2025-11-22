import React from 'react';
import { TeamMember } from '../types';

const members: TeamMember[] = [
  { name: 'Can Yılmaz', role: 'Kurucu & Lead Developer', imageUrl: 'https://picsum.photos/300/300?grayscale' },
  { name: 'Zeynep Kaya', role: 'Head of Design', imageUrl: 'https://picsum.photos/301/301?grayscale' },
  { name: 'Murat Demir', role: 'Senior DevOps Engineer', imageUrl: 'https://picsum.photos/302/302?grayscale' },
];

const Team: React.FC = () => {
  return (
    <section className="py-24 bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-12">
             <div className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">EKİBİMİZ</div>
             <h2 className="text-3xl font-bold text-white">Dijital Mimarlarımız</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {members.map((member, i) => (
                <div key={i} className="group relative overflow-hidden rounded-xl">
                    {/* Image */}
                    <div className="aspect-square w-full overflow-hidden bg-gray-800">
                        <img 
                            src={member.imageUrl} 
                            alt={member.name} 
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 group-hover:grayscale-0 grayscale opacity-80 group-hover:opacity-100"
                        />
                    </div>
                    {/* Overlay Info */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent flex flex-col justify-end p-6 text-left">
                        <h3 className="text-xl font-bold text-white">{member.name}</h3>
                        <p className="text-brand-400 text-sm font-medium">{member.role}</p>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
