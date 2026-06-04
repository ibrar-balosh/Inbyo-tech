/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Search, X, Layers, Code, Brain, ChevronRight, Menu, HelpCircle } from 'lucide-react';
import { SYSTEM_LOGO, CAPABILITIES, PROJECTS } from '../data';

interface NavbarProps {
  onContactClick: () => void;
  onSectionClick: (sectionId: string) => void;
  currentPage: string;
  onPageChange: (page: string) => void;
}

export default function Navbar({ onContactClick, onSectionClick, currentPage, onPageChange }: NavbarProps) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Simple reactive search filtering
  const filteredCapabilities = CAPABILITIES.filter(item =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredProjects = PROJECTS.filter(item =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-100 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-12">
        
        {/* Brand Logo and Name */}
        <div 
          onClick={() => onPageChange('home')} 
          className="flex cursor-pointer items-center gap-3 transition-opacity hover:opacity-90"
          id="nav-logo"
        >
          <img 
            alt="Inbyo Tech Logo" 
            className="h-10 w-10 object-contain" 
            src={SYSTEM_LOGO} 
            referrerPolicy="no-referrer"
          />
          <div className="font-sans text-xl font-extrabold tracking-tighter text-black uppercase">
            Inbyo Tech
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-10">
          <button 
            onClick={() => onPageChange('home')}
            className={`font-sans text-[15px] font-semibold transition-colors cursor-pointer ${
              currentPage === 'home' ? 'text-primary' : 'text-gray-600 hover:text-primary'
            }`}
            id="nav-link-home"
          >
            Home
          </button>
          <button 
            onClick={() => onPageChange('services')}
            className={`font-sans text-[15px] font-semibold transition-colors cursor-pointer ${
              currentPage === 'services' ? 'text-primary' : 'text-gray-600 hover:text-primary'
            }`}
            id="nav-link-services"
          >
            Services
          </button>
          <button 
            onClick={() => onPageChange('about')}
            className={`font-sans text-[15px] font-semibold transition-colors cursor-pointer ${
              currentPage === 'about' ? 'text-primary' : 'text-gray-600 hover:text-primary'
            }`}
            id="nav-link-about"
          >
            About Us
          </button>
          <button 
            onClick={() => onPageChange('blog')}
            className={`font-sans text-[15px] font-semibold transition-colors cursor-pointer ${
              currentPage === 'blog' ? 'text-primary' : 'text-gray-600 hover:text-primary'
            }`}
            id="nav-link-blog"
          >
            Blog
          </button>
          <button 
            onClick={() => onPageChange('contact')}
            className={`font-sans text-[15px] font-semibold transition-colors cursor-pointer ${
              currentPage === 'contact' ? 'text-primary' : 'text-gray-600 hover:text-primary'
            }`}
            id="nav-link-contact"
          >
            Contact
          </button>
        </nav>

        {/* Action Controls & Right Menu */}
        <div className="flex items-center gap-4">
          {/* Quick Search Button */}
          <button 
            type="button"
            onClick={() => setIsSearchOpen(true)}
            className="p-2 text-gray-500 hover:text-primary hover:bg-gray-50 rounded-full transition-all cursor-pointer"
            title="Search index"
            id="btn-nav-search"
          >
            <Search className="h-5 w-5" />
          </button>

          {/* Get Started CTA */}
          <button 
            type="button"
            onClick={onContactClick}
            className="hidden sm:inline-flex items-center justify-center bg-primary hover:bg-primary-dark text-white px-6 py-2.5 rounded text-sm font-bold shadow-md hover:shadow-lg hover:shadow-primary/20 transition-all cursor-pointer tracking-tight"
            id="btn-nav-getstarted"
          >
            Get Started
          </button>

          {/* Mobile Menu Toggle */}
          <button 
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 md:hidden text-gray-600 hover:text-primary hover:bg-gray-50 rounded"
            id="btn-mobile-menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-6 py-4 space-y-3 shadow-lg absolute w-full left-0 animate-fadeIn animate-duration-200">
          <button 
            type="button"
            onClick={() => { onPageChange('home'); setMobileMenuOpen(false); }}
            className="block w-full text-left py-2 font-semibold text-gray-700 hover:text-primary"
          >
            Home
          </button>
          <button 
            type="button"
            onClick={() => { onPageChange('services'); setMobileMenuOpen(false); }}
            className="block w-full text-left py-2 font-semibold text-gray-700 hover:text-primary"
          >
            Services
          </button>
          <button 
            type="button"
            onClick={() => { onPageChange('about'); setMobileMenuOpen(false); }}
            className="block w-full text-left py-2 font-semibold text-gray-700 hover:text-primary"
          >
            About Us
          </button>
          <button 
            type="button"
            onClick={() => { onPageChange('blog'); setMobileMenuOpen(false); }}
            className="block w-full text-left py-2 font-semibold text-gray-700 hover:text-primary"
          >
            Blog
          </button>
          <button 
            type="button"
            onClick={() => { onPageChange('contact'); setMobileMenuOpen(false); }}
            className="block w-full text-center bg-primary text-white py-3 rounded font-bold"
          >
            Contact
          </button>
        </div>
      )}

      {/* Dynamic Search Console Modal */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 p-4 pt-16 md:pt-24 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-2xl overflow-hidden rounded-lg bg-white shadow-2xl border border-gray-100 flex flex-col max-h-[80vh]">
            
            {/* Search Input Area */}
            <div className="flex items-center gap-3 border-b border-gray-100 px-4 py-4">
              <Search className="h-5 w-5 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search capabilities, tech stack, fintech projects..." 
                className="flex-1 bg-transparent font-sans text-base text-gray-900 border-none outline-none focus:ring-0 placeholder:text-gray-400"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
              />
              <button 
                type="button"
                onClick={() => { setIsSearchOpen(false); setSearchQuery(''); }}
                className="p-1 rounded hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Results Console */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              
              {/* Capabilities Matches */}
              <div>
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Capabilities & Services</h4>
                {filteredCapabilities.length === 0 ? (
                  <p className="text-sm text-gray-500 italic px-2">No matching capabilities found.</p>
                ) : (
                  <div className="space-y-2">
                    {filteredCapabilities.map(item => (
                      <div 
                        key={item.id}
                        onClick={() => {
                          setIsSearchOpen(false);
                          setSearchQuery('');
                          onSectionClick('services');
                        }}
                        className="p-3 rounded border border-transparent hover:border-blue-100 hover:bg-blue-50/50 cursor-pointer transition-all flex items-start gap-3"
                      >
                        <div className="p-1.5 rounded bg-blue-100 text-primary">
                          {item.icon === 'cloud' && <Layers className="h-4 w-4" />}
                          {item.icon === 'code' && <Code className="h-4 w-4" />}
                          {item.icon === 'psychology' && <Brain className="h-4 w-4" />}
                        </div>
                        <div>
                          <div className="text-sm font-bold text-gray-900">{item.title}</div>
                          <div className="text-xs text-gray-500 line-clamp-1">{item.description}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Projects Matches */}
              <div>
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Active Case Studies</h4>
                {filteredProjects.length === 0 ? (
                  <p className="text-sm text-gray-500 italic px-2">No matching case studies/work found.</p>
                ) : (
                  <div className="space-y-3">
                    {filteredProjects.map(proj => (
                      <div 
                        key={proj.id}
                        onClick={() => {
                          setIsSearchOpen(false);
                          setSearchQuery('');
                          onSectionClick('work');
                        }}
                        className="p-3 rounded border border-transparent hover:border-blue-100 hover:bg-blue-50/50 cursor-pointer transition-all flex items-start justify-between"
                      >
                        <div className="space-y-1">
                          <span className="text-[10px] font-bold uppercase tracking-widest text-primary bg-blue-50 px-2 py-0.5 rounded">
                            {proj.category}
                          </span>
                          <div className="text-sm font-bold text-gray-900 mt-1">{proj.title}</div>
                          <div className="text-xs text-gray-500 line-clamp-1">{proj.description}</div>
                        </div>
                        <ChevronRight className="h-4 w-4 text-gray-400 self-center" />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Console Footer help */}
            <div className="bg-gray-55/50 px-6 py-3 border-t border-gray-100 bg-gray-50 flex items-center justify-between text-xs text-gray-400 font-mono">
              <span className="flex items-center gap-1.5">
                <HelpCircle className="h-3 w-3" /> Quick index updated live
              </span>
              <span>ESC to dismiss</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
