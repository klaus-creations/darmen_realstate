
import React from 'react';
import { Page } from '../types';
import { Instagram, Facebook, Twitter, Linkedin } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#1A1A1A] text-white py-24 rounded-t-[60px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-16">
          <div className="space-y-8 col-span-1 lg:col-span-1">
            <div className="flex items-center cursor-pointer" onClick={() => onNavigate('home')}>
              <span className="text-3xl font-black tracking-tighter text-white">HOUSIFY</span>
              <div className="w-2 h-2 rounded-full bg-[#C28D4E] ml-1 mt-2"></div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Redefining the standard of luxury living. We provide an unparalleled experience in the real estate market through dedication, integrity, and local expertise.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-[#C28D4E] transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
          
          <div className="space-y-8">
            <h5 className="text-lg font-bold">Quick Links</h5>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><button onClick={() => onNavigate('home')} className="hover:text-white transition-colors">Home</button></li>
              <li><button onClick={() => onNavigate('properties')} className="hover:text-white transition-colors">Properties</button></li>
              <li><button onClick={() => onNavigate('agents')} className="hover:text-white transition-colors">Our Agents</button></li>
              <li><button onClick={() => onNavigate('services')} className="hover:text-white transition-colors">Services</button></li>
            </ul>
          </div>

          <div className="space-y-8">
            <h5 className="text-lg font-bold">Company</h5>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
              <li><button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors">Contact Support</button></li>
            </ul>
          </div>

          <div className="space-y-8">
            <h5 className="text-lg font-bold">Newsletter</h5>
            <p className="text-gray-400 text-sm">Subscribe to get the latest property updates and news.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Email address" 
                className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-sm outline-none focus:border-[#C28D4E] transition-all"
              />
              <button className="absolute right-2 top-2 bottom-2 px-4 bg-[#C28D4E] rounded-xl text-xs font-bold hover:bg-[#A6753D] transition-all">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-gray-500 font-medium">&copy; 2024 Housify Premium Real Estate. Crafted for Excellence.</p>
          <div className="flex gap-8 text-xs text-gray-500 font-medium">
            <a href="#" className="hover:text-[#C28D4E]">Instagram</a>
            <a href="#" className="hover:text-[#C28D4E]">LinkedIn</a>
            <a href="#" className="hover:text-[#C28D4E]">Facebook</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
