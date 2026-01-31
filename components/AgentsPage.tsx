
import React from 'react';
import { Mail, Phone, Instagram, Twitter } from 'lucide-react';
import { AGENTS } from '@/constants/agents';
import Image from 'next/image';

const AgentsPage: React.FC = () => {
  return (
    <div className="space-y-20 animate-in fade-in duration-700">
      <div className="text-center space-y-6">
        <h1 className="text-3xl md:text-4xl 2xl:text-4xl font-extrabold leading-[1.1] text-[#1A1A1A]">Meet Our <span className="text-[#C28D4E]">Experts</span></h1>
        <p className="text-gray-700 max-w-2xl mx-auto text-lg">
          Our team of dedicated professionals is here to guide you through every step of your real estate journey.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {AGENTS.map((agent) => (
          <div key={agent.id} className="group bg-white rounded-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-500">
            <div className="h-[400px] overflow-hidden relative">
              <Image
                src={agent.image}
                alt={agent.name}
                width={400}
                height={400}
                className="w-full h-full object-cover  transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                <div className="flex gap-4">
                  <button className="bg-white/20 backdrop-blur-md p-3 rounded-full text-white hover:bg-[#C28D4E] transition-colors">
                    <Instagram size={18} />
                  </button>
                  <button className="bg-white/20 backdrop-blur-md p-3 rounded-full text-white hover:bg-[#C28D4E] transition-colors">
                    <Twitter size={18} />
                  </button>
                </div>
              </div>
            </div>
            <div className="p-8 space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-[#1A1A1A]">{agent.name}</h3>
                <p className="text-[#C28D4E] font-semibold text-sm uppercase tracking-wider">{agent.role}</p>
              </div>
              <div className="space-y-3 pt-4 border-t border-gray-50">
                <div className="flex items-center gap-3 text-gray-500 text-sm">
                  <Mail size={16} className="text-[#C28D4E]" />
                  <span>{agent.email}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-500 text-sm">
                  <Phone size={16} className="text-[#C28D4E]" />
                  <span>{agent.phone}</span>
                </div>
              </div>
              <button className="w-full py-4 bg-[#1A1A1A] text-white rounded-full font-bold hover:bg-[#C28D4E] transition-colors">
                Book a Consultation
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AgentsPage;
