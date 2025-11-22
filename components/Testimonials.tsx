import React from 'react';
import { Star, Quote } from 'lucide-react';
import { TestimonialItem } from '../types';

const testimonials: TestimonialItem[] = [
  { name: 'Ahmet K.', role: 'Eğitim Danışmanı', content: '"CoachMaster sayesinde iş yüküm yarı yarıya azaldı. Artık sadece öğrencilerime odaklanabiliyorum."', rating: 5 },
  { name: 'Global Lojistik A.Ş.', role: 'Kurumsal', content: '"Nexus Digital ekibi, karmaşık lojistik süreçlerimizi inanılmaz basit bir arayüze dönüştürdü."', rating: 5 },
  { name: 'StartUp Inc.', role: 'CEO', content: '"MVP sürecimizi o kadar hızlı yönettiler ki, pazara planladığımızdan 2 ay önce girdik."', rating: 5 },
];

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
             <div className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">REFERANSLAR</div>
             <h2 className="text-3xl font-bold text-white">Müşterilerimiz Ne Diyor?</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((item, index) => (
                <div key={index} className="bg-white/[0.03] border border-white/5 p-8 rounded-2xl relative group hover:bg-white/[0.05] transition-colors">
                    <Quote className="absolute top-6 right-6 text-white/10 w-8 h-8 group-hover:text-brand-500/20 transition-colors" />
                    <div className="flex gap-1 mb-6">
                        {[...Array(item.rating)].map((_, i) => (
                            <Star key={i} size={16} className="text-yellow-500 fill-yellow-500" />
                        ))}
                    </div>
                    <p className="text-gray-300 mb-8 text-lg leading-relaxed">
                        {item.content}
                    </p>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
                            {item.name.substring(0, 1)}
                        </div>
                        <div>
                            <div className="text-white font-bold text-sm">{item.name}</div>
                            <div className="text-gray-500 text-xs">{item.role}</div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
