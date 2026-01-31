
import React from 'react';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '@/constants/testimonials.constant';

const Testimonials: React.FC = () => {
  return (
    <section className="py-12">
      <div className="text-center space-y-4 mb-16">
        <h2 className="text-3xl md:text-4xl 2xl:text-4xl font-extrabold leading-[1.1] text-[#1A1A1A]">What Our <span className="text-[#C28D4E]">Clients</span> Say</h2>
        <p className="text-gray-500 max-w-2xl mx-auto">
          Hear from the thousands of happy homeowners and investors who found their perfect place with Housify.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {TESTIMONIALS.map((t) => (
          <div key={t.id} className="bg-white p-10 rounded-[40px] shadow-xl shadow-gray-100/50 border border-gray-50 relative group hover:-translate-y-2 transition-all duration-300">
            <div className="absolute top-8 right-8 text-[#C28D4E]/10 group-hover:text-[#C28D4E]/20 transition-colors">
              <Quote size={64} />
            </div>

            <div className="flex gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  fill={i < t.rating ? "#C28D4E" : "none"}
                  className={i < t.rating ? "text-[#C28D4E]" : "text-gray-200"}
                />
              ))}
            </div>

            <p className="text-gray-600 leading-relaxed mb-8 relative z-10">
              "{t.content}"
            </p>

            <div className="flex items-center gap-4">
              <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full ring-2 ring-[#C28D4E]/20" />
              <div>
                <h4 className="font-bold text-[#1A1A1A]">{t.name}</h4>
                <p className="text-xs text-gray-400 font-semibold uppercase">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
