
import React from 'react';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

interface CTASectionProps {
  onNavigate: (page: any) => void;
}

const CTASection: React.FC<CTASectionProps> = ({ onNavigate }) => {
  return (
    <section className="relative h-[70vh] rounded-lg overflow-hidden flex items-center justify-center text-center">
      <Image
        src="/images/property11.jpg"
        alt="Dream Property"
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-[#1A1A1A]/70 backdrop-blur-[2px]" />

      <div className="relative z-10 px-8 space-y-8">
        <h2 className="text-4xl md:text-5xl font-bold text-white max-w-4xl leading-tight">
          Ready to Find Your <br />
          <span className="text-[#C28D4E]">Dream Property?</span>
        </h2>
        <p className="text-gray-300 text-lg max-w-2xl mx-auto">
          Contact our team today for a personalized consultation and take the first step towards your new life.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button
            onClick={() => onNavigate('contact')}
            className="bg-[#C28D4E] text-white px-10 py-4 rounded-full font-bold flex items-center gap-3 hover:bg-[#A6753D] hover:-translate-y-1 transition-all shadow-2xl shadow-[#C28D4E]/30"
          >
            Contact Agent <ArrowRight size={20} />
          </button>
          <button
            onClick={() => onNavigate('properties')}
            className="bg-white text-[#1A1A1A] px-10 py-4 rounded-full font-bold hover:bg-gray-100 transition-all"
          >
            Browse Listings
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
