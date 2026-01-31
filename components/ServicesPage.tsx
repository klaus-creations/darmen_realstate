
import React from 'react';
import { Home, Key, ShieldCheck, MapPin, BarChart3, Users } from 'lucide-react';

const services = [
  { icon: Home, title: 'Buy a Home', desc: 'Find your dream home with our expert agents who know every corner of the market.' },
  { icon: Key, title: 'Sell a Home', desc: 'Get the best value for your property with our premium marketing strategies and network.' },
  { icon: ShieldCheck, title: 'Property Management', desc: 'Stress-free ownership with our comprehensive management and maintenance services.' },
  { icon: MapPin, title: 'Location Scouting', desc: 'Need a specific neighborhood? We analyze trends to find the next growing hotspots.' },
  { icon: BarChart3, title: 'Investment Advice', desc: 'Grow your portfolio with data-driven insights and high-yield property recommendations.' },
  { icon: Users, title: 'Legal Support', desc: 'Seamless transactions with our network of top-tier real estate attorneys and consultants.' },
];

const ServicesPage: React.FC = () => {
  return (
    <div className="space-y-10 animate-in slide-in-from-bottom-10 duration-700">
      <div className="relative rounded-lg overflow-hidden bg-[#1A1A1A] p-20 text-center space-y-6">
        <div className="absolute inset-0 opacity-20 pointer-events-none overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_#C28D4E_0%,_transparent_70%)]" />
        </div>
        <h1 className="text-3xl md:text-4xl 2xl:text-5xl font-extrabold leading-[1.1] text-white">Our Premium <span className="text-[#C28D4E]">Services</span></h1>
        <p className="text-gray-200 max-w-2xl mx-auto text-lg relative z-10">
          Tailored solutions for every real estate need. We combine tradition with innovation.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-8">
        {services.map((s, i) => (
          <div key={i} className="p-5 rounded-lg  border border-[#C28D4E]/40  hover:shadow-lg transition-all duration-500 group bg8-[#C28D4E]">
            <div className="w-16 h-16  rounded-2xl flex items-center justify-center mb-8  text-[#C28D4E] transition-colors duration-500">
              <s.icon size={32} />
            </div>
            <h3 className="text-xl lg:text-2xl  text-[#1A1A1A] mb-4">{s.title}</h3>
            <p className="text-gray-700 leading-relaxed text-sm">
              {s.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServicesPage;
