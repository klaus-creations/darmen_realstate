"use client";

import React from 'react';
import type { Page } from '@/types/page';

interface NavbarProps {
  onNavigate: (page: Page) => void;
  activePage: Page;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, activePage }) => {
  const navLinks: { label: string; page: Page; sectionId?: string }[] = [
    { label: 'Home', page: 'home', sectionId: 'hero' },
    { label: 'Properties', page: 'properties', sectionId: 'properties' },
    { label: 'Agents', page: 'agents', sectionId: 'agents' },
    { label: 'Services', page: 'services', sectionId: 'services' },
  ];

  const scrollToSection = (sectionId: string, page: Page) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      onNavigate(page);
    }
  };

  return (
    <nav className="container mx-auto flex py-3 lg:py-4 items-center justify-between sticky top-0 z-50 bg-[#FDFDFD]/80 backdrop-blur-md">
      <div className="flex items-center cursor-pointer" onClick={() => scrollToSection('hero', 'home')}>
        <span className="text-3xl font-black tracking-tighter text-[#1A1A1A]">DERMAN</span>
        <div className="w-2 h-2 rounded-full bg-[#C28D4E] ml-1 mt-2"></div>
      </div>

      <div className="hidden md:flex items-center space-x-12">
        {navLinks.map((link) => (
          <button
            key={link.page}
            onClick={() => link.sectionId ? scrollToSection(link.sectionId, link.page) : onNavigate(link.page)}
            className={`text-sm font-bold transition-all relative py-2 ${activePage === link.page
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
          onClick={() => scrollToSection('contact', 'contact')}
          className="bg-[#1A1A1A] text-white px-8 py-3.5 rounded-full text-sm font-bold  hover:bg-[#C28D4E] hover:-translate-y-1 transition-all active:scale-95"
        >
          Contact Us
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
