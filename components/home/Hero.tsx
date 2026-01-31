import React from 'react';
import { STATS } from '@/constants/testimonials.constant';
import Image from 'next/image';

const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden rounded-lg min-h-[80vh] flex items-center">
        <Image
              src={'/images/hero.jpg'}
              alt={"Hero image"}
              fill
              priority={true}
              className="object-cover"
              sizes="100vw"
            />
      <div className="absolute inset-0 bg-linear-to-r from-black/80 to-secondary/30" />
      <div className="relative z-10 px-8 md:px-16 w-full flex flex-col md:flex-row justify-between items-end pb-12 gap-12">
        <div className="max-w-2xl text-white space-y-3 lg:space-y-5">
          <h1 className="text-3xl md:text-4xl 2xl:text-5xl font-extrabold leading-[1.1]">
            Find Your Dream<br />Home Today
          </h1>
          <p className="text-lg text-gray-100 max-w-md">
            Welcome to our real estate agency, where your dream home awaits.
            Browse our listings and find the perfect property for you.
          </p>
          <div className="flex space-x-4">
            <button className="bg-white text-black px-10 py-3.5 rounded-full font-bold hover:bg-gray-100 transition-all">
              View
            </button>
            <button className="border border-white/50 text-white px-8 py-3.5 rounded-full font-bold hover:bg-white/10 transition-all">
              Learn More
            </button>
          </div>
        </div>

        {/* Stats Card Overlay */}
        <div className="bg-white rounded-lg p-6 md:w-[450px] shadow-sm">
          <h3 className="text-2xl font-bold text-[#1A1A1A] mb-2">Who We Are?</h3>
          <p className="text-gray-700 text-sm mb-8 leading-relaxed">
            We offer a range of services including buying, selling, and property management.
          </p>
          <div className="grid grid-cols-3 gap-6">
            {STATS.map((stat, idx) => (
              <div key={idx} className="space-y-1">
                <div className="text-2xl font-bold text-[#1A1A1A]">{stat.value}</div>
                <div className="text-[10px] font-semibold text-gray-700 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
