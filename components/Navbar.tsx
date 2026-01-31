
import React from 'react';
import { ChevronDown } from 'lucide-react';
import { Page } from '../types';

interface NavbarProps {
  onNavigate: (page: Page) => void;
  activePage: Page;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, activePage }) => {
  const navLinks: { label: string; page: Page }[] = [
    { label: 'Home', page: 'home' },
    { label: 'Properties', page: 'properties' },
    { label: 'Agents', page: 'agents' },
    { label: 'Services', page: 'services' },
  ];

  return (
    <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex items-center justify-between sticky top-0 z-50 bg-[#FDFDFD]/80 backdrop-blur-md">
      <div className="flex items-center cursor-pointer" onClick={() => onNavigate('home')}>
        <span className="text-3xl font-black tracking-tighter text-[#1A1A1A]">HOUSIFY</span>
        <div className="w-2 h-2 rounded-full bg-[#C28D4E] ml-1 mt-2"></div>
      </div>

      <div className="hidden md:flex items-center space-x-12">
        {navLinks.map((link) => (
          <button 
            key={link.page}
            onClick={() => onNavigate(link.page)}
            className={`text-sm font-bold transition-all relative py-2 ${
              activePage === link.page 
                ? 'text-[#C28D4E]' 
                : 'text-gray-500 hover:text-[#1A1A1A]'
            }`}
          >
            {link.label}
            {activePage === link.page && (
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#C28D4E] rounded-full"></span>
            )}
          </button>
        ))}
      </div>

      <div>
        <button 
          onClick={() => onNavigate('contact')}
          className="bg-[#1A1A1A] text-white px-8 py-3.5 rounded-full text-sm font-bold shadow-xl shadow-gray-200 hover:bg-[#C28D4E] hover:-translate-y-1 transition-all active:scale-95"
        >
          Contact Us
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
