import React from 'react';
import { Shield, Search, Clock, Award } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Trusted Expertise',
    desc: 'With over 15 years in the market, our agents are the most trusted advisors in the industry.'
  },
  {
    icon: Search,
    title: 'Smart Matching',
    desc: 'Our AI-driven search helps you find properties that truly fit your lifestyle and budget.'
  },
  {
    icon: Clock,
    title: 'Fast Processing',
    desc: 'We minimize paperwork and maximize speed, getting you into your new home faster.'
  },
  {
    icon: Award,
    title: 'Premium Quality',
    desc: 'We only list properties that meet our rigorous standards for quality and value.'
  }
];

const WhyChooseUs: React.FC = () => {
  return (
    <section className="">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((f, i) => (
          <div key={i} className="group p-4 lg:p-8 rounded-lg bgh-[#F8F9FA] bg-[#C28D4E]  hover:shadow-2xl hover:shadow-gray-200 transition-all duration-500 border border-transparent hover:border-gray-100">
            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-8 shadow-sm transition-all duration-500">
              <f.icon size={28} />
            </div>
            <h3 className="text-xl lg:text-2xl font-bold text-white mb-2">{f.title}</h3>
            <p className="text-gray-100 text-sm leading-relaxed">
              {f.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;
