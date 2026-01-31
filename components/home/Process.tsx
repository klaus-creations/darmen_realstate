
import React from 'react';

const steps = [
  {
    number: '01',
    title: 'Search Property',
    desc: 'Browse through our extensive library of premium listings across the country.'
  },
  {
    number: '02',
    title: 'Visit Home',
    desc: 'Schedule a private tour with our expert agents at your convenience.'
  },
  {
    number: '03',
    title: 'Closing Deal',
    desc: 'Handle all the paperwork with ease and move into your dream home.'
  }
];

const Process: React.FC = () => {
  return (
    <section className="py-24 bg-[#1A1A1A] rounded-[60px] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-[#C28D4E]/10 blur-[120px] rounded-full -mr-24" />
      
      <div className="relative z-10 px-8 md:px-20 text-center mb-20">
        <h2 className="text-5xl font-bold text-white mb-6">How It <span className="text-[#C28D4E]">Works</span></h2>
        <p className="text-gray-400 max-w-xl mx-auto">
          We've simplified the real estate process so you can focus on what matters most: finding a place to call home.
        </p>
      </div>

      <div className="relative z-10 px-8 md:px-20 grid grid-cols-1 md:grid-cols-3 gap-16">
        {steps.map((step, i) => (
          <div key={i} className="relative group">
            <div className="text-8xl font-black text-white/5 absolute -top-12 -left-4 group-hover:text-[#C28D4E]/10 transition-colors duration-500">
              {step.number}
            </div>
            <div className="relative pt-8">
              <h4 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-[#C28D4E] text-white text-xs flex items-center justify-center font-bold">
                  {i + 1}
                </span>
                {step.title}
              </h4>
              <p className="text-gray-400 text-sm leading-relaxed">
                {step.desc}
              </p>
            </div>
            {i < steps.length - 1 && (
              <div className="hidden md:block absolute top-1/2 -right-8 w-16 h-[2px] bg-gradient-to-r from-[#C28D4E]/50 to-transparent" />
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Process;
