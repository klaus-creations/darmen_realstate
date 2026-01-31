"use client"

import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { PROPERTIES } from '@/constants/properties';
import Image from 'next/image';

const Showcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'Buy' | 'Rent' | 'Sold'>('Buy');

  const filteredProperties = PROPERTIES.filter(p => p.category === activeTab);

  return (
    <section className="py-12 text-center space-y-12">
      <h2 className="text-5xl font-bold text-[#1A1A1A]">Property Showcase</h2>

      <div className="flex flex-col md:flex-row items-center justify-center gap-6">
        <div className="flex bg-gray-100 p-1.5 rounded-full">
          {(['Buy', 'Rent', 'Sold'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-8 py-2.5 rounded-full text-sm font-bold transition-all ${activeTab === tab
                  ? 'bg-[#C28D4E] text-white shadow-lg shadow-[#C28D4E]/20'
                  : 'text-gray-500 hover:text-gray-800'
                }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="relative w-full max-w-md">
          <input
            type="text"
            placeholder="Enter City or Zip Code"
            className="w-full bg-gray-100 py-3.5 px-6 rounded-full text-sm outline-none focus:ring-2 focus:ring-[#C28D4E]/20 transition-all border border-transparent"
          />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#C28D4E] p-2 rounded-full text-white">
            <Search size={18} />
          </button>
        </div>
      </div>

      <div className="flex overflow-x-auto scrollbar-hide gap-8 pb-8 px-4 -mx-4">
        {filteredProperties.map((property) => (
          <div key={property.id} className="min-w-[320px] md:min-w-[380px] bg-white rounded-[40px] overflow-hidden group border border-gray-100 hover:shadow-2xl transition-all duration-500">
            <div className="h-[280px] overflow-hidden relative">
              <Image
                src={property.image}
                alt={property.title}
                width={380}
                height={280}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </div>
            <div className="p-8 text-left space-y-6">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-lg font-bold text-[#1A1A1A]">{property.location}</h4>
                  <p className="text-xs text-gray-400 font-semibold uppercase tracking-widest mt-1">Prime Location</p>
                </div>
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                <div className="flex gap-6 text-[11px] font-bold text-gray-500">
                  <div className="text-center">
                    <div className="text-black text-sm">{property.sqFt}</div>
                    <div>Sq. Ft</div>
                  </div>
                  <div className="text-center">
                    <div className="text-black text-sm">{property.beds}</div>
                    <div>Beds</div>
                  </div>
                  <div className="text-center">
                    <div className="text-black text-sm">{property.baths}</div>
                    <div>Baths</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center gap-2">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className={`w-2 h-2 rounded-full ${i === 1 ? 'bg-[#C28D4E]' : 'bg-gray-200'}`} />
        ))}
      </div>
    </section>
  );
};

export default Showcase;
