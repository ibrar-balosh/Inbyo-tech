/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Globe2, MapPin, Clock, KeyRound, ExternalLink, X, ShieldAlert } from 'lucide-react';
import { FOOTER_BG, SYSTEM_LOGO } from '../data';

interface FooterProps {
  onContactClick: () => void;
  onSectionClick: (id: string) => void;
  currentPage: string;
  onPageChange: (page: string) => void;
}

interface LocationObj {
  city: string;
  address: string;
  tz: string;
  latency: string;
}

export default function Footer({ onContactClick, onSectionClick, currentPage, onPageChange }: FooterProps) {
  const [locationsOpen, setLocationsOpen] = useState(false);
  const [selectedOffice, setSelectedOffice] = useState<string>('Silicon Valley');
  const [modalTitle, setModalTitle] = useState<string>('');
  const [modalText, setModalText] = useState<string>('');

  const officeDetails: Record<string, LocationObj> = {
    'Silicon Valley': {
      city: 'Silicon Valley // California',
      address: '3000 Sand Hill Road, Building 4, Menlo Park, CA 94025',
      tz: 'Los Angeles (PST / UTC-8)',
      latency: '4ms routing index'
    },
    'Singapore Hub': {
      city: 'Marina Bay // Singapore',
      address: '8 Marina View, Asia Square Tower 1, Singapore 018960',
      tz: 'Singapore (SGT / UTC+8)',
      latency: '9ms routing index'
    },
    'Zürich Lab': {
      city: 'Zürich // Switzerland',
      address: 'Bahnhofstrasse 102, 8001 Zürich, Switzerland',
      tz: 'Zürich (CET / UTC+1)',
      latency: '15ms routing index'
    }
  };

  const handleLegalClick = (topic: string, text: string) => {
    setModalTitle(topic);
    setModalText(text);
  };

  const activeOffice = officeDetails[selectedOffice] || officeDetails['Silicon Valley'];

  return (
    <footer className="w-full bg-white relative overflow-hidden border-t border-gray-100 py-24">
      {/* Footer Hotlinked Abstract Background */}
      <div className="absolute inset-0 z-0 opacity-15 pointer-events-none select-none">
        <img 
          alt="Abstract background" 
          className="w-full h-full object-cover object-bottom" 
          src={FOOTER_BG}
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 space-y-16">
        
        {/* Main Grid Content */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-16 lg:gap-24">
          
          {/* Logo and Tagline Column */}
          <div className="max-w-sm space-y-6">
            <div 
              onClick={() => onPageChange('home')}
              className="flex items-center gap-3 cursor-pointer hover:opacity-90 transition-opacity"
            >
              <img 
                alt="Inbyo Tech Logo" 
                className="h-8 w-8 object-contain" 
                src={SYSTEM_LOGO}
                referrerPolicy="no-referrer"
              />
              <div className="font-sans text-lg font-black tracking-tighter text-black uppercase">
                Inbyo Tech
              </div>
            </div>

            <p className="font-sans text-sm text-gray-500 font-medium leading-relaxed">
              Engineering high-performance digital ecosystems with relentless precision and innovative strategy.
            </p>

            {/* Micro Social Buttons */}
            <div className="flex gap-3">
              <button 
                type="button"
                onClick={() => onPageChange('contact')}
                className="w-10 h-10 rounded bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:text-primary hover:border-primary transition-all cursor-pointer shadow-sm"
                title="Email Us"
              >
                <Mail className="h-4.5 w-4.5" />
              </button>
              <button 
                type="button"
                onClick={() => setLocationsOpen(true)}
                className="w-10 h-10 rounded bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:text-primary hover:border-primary transition-all cursor-pointer shadow-sm"
                title="Global Locations"
              >
                <Globe2 className="h-4.5 w-4.5" />
              </button>
            </div>
          </div>

          {/* Links Directories Column */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-16 lg:gap-24">
            
            {/* Services Links Column */}
            <div className="space-y-4">
              <h5 className="font-sans text-xs font-bold text-gray-900 uppercase tracking-widest font-mono">
                Services
              </h5>
              <div className="flex flex-col gap-3 text-sm font-semibold text-gray-500">
                <button type="button" onClick={() => onPageChange('services')} className="hover:text-primary text-left cursor-pointer">
                  Cloud Infrastructure
                </button>
                <button type="button" onClick={() => onPageChange('services')} className="hover:text-primary text-left cursor-pointer">
                  Custom Dev
                </button>
                <button type="button" onClick={() => onPageChange('services')} className="hover:text-primary text-left cursor-pointer">
                  AI & ML
                </button>
              </div>
            </div>

            {/* Company Links Column */}
            <div className="space-y-4">
              <h5 className="font-sans text-xs font-bold text-gray-900 uppercase tracking-widest font-mono">
                Company
              </h5>
              <div className="flex flex-col gap-3 text-sm font-semibold text-gray-500">
                <button type="button" onClick={() => onPageChange('about')} className="hover:text-primary text-left cursor-pointer">
                  About Us
                </button>
                <button type="button" onClick={() => onPageChange('blog')} className="hover:text-primary text-left cursor-pointer">
                  Blog
                </button>
                <button type="button" onClick={() => onPageChange('contact')} className="hover:text-primary text-left cursor-pointer">
                  Careers
                </button>
                <button type="button" onClick={() => onSectionClick('work')} className="hover:text-primary text-left cursor-pointer">
                  Portfolio
                </button>
              </div>
            </div>

            {/* Legal Link triggers with custom modals */}
            <div className="space-y-4 col-span-2 md:col-span-1">
              <h5 className="font-sans text-xs font-bold text-gray-900 uppercase tracking-widest font-mono">
                Legal
              </h5>
              <div className="flex flex-col gap-3 text-sm font-semibold text-gray-500">
                <button 
                  type="button" 
                  onClick={() => handleLegalClick('Privacy Policy', 'Your client data, system telemetry reports, and configuration settings are fully isolated and subject to zero tracking mechanics. We do not store, leak, or sell diagnostic outputs.')} 
                  className="hover:text-primary text-left cursor-pointer"
                >
                  Privacy Policy
                </button>
                <button 
                  type="button" 
                  onClick={() => handleLegalClick('Terms of Service', 'By accessing this platform, you acknowledge that all architectural projections and calculations generated represent technical estimations. Real-world service parameters vary based on custom agreements.')} 
                  className="hover:text-primary text-left cursor-pointer"
                >
                  Terms
                </button>
                <button 
                  type="button" 
                  onClick={() => handleLegalClick('Cookie Directives', 'This website uses simple local storage arrays uniquely to save your cursor parameters and simulated monitor metrics across sessions. No third-party trace protocols exist.')} 
                  className="hover:text-primary text-left cursor-pointer"
                >
                  Cookies
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Sitemap and Global Locations bottom bar */}
        <div className="border-t border-gray-100 pt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-gray-400 font-mono">
          <p className="font-bold uppercase tracking-tight text-center md:text-left">
            © 2024 Inbyo tech Solutions. All rights reserved.
          </p>
          <div className="flex gap-8">
            <button type="button" onClick={() => handleLegalClick('Platform Sitemap', 'Direct Coordinates: Home Section, Capabilities Hub (Cloud Solutions, custom backend, AI strategy), Real Work Case Studies (ledger, nexus, sentinel), Live Performance Health Monitor, Consultation scheduler.')} className="font-bold hover:text-primary uppercase cursor-pointer">
              Sitemap
            </button>
            <button type="button" onClick={() => setLocationsOpen(true)} className="font-bold hover:text-primary uppercase cursor-pointer flex items-center gap-1">
              <Globe2 className="h-3.5 w-3.5" /> Global Locations
            </button>
          </div>
        </div>

      </div>

      {/* Global Locations Map Overlay Console */}
      {locationsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-lg bg-white rounded-lg shadow-2xl border border-gray-100 overflow-hidden flex flex-col">
            
            <div className="bg-primary text-white p-6 justify-between flex items-center shrink-0">
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-bold uppercase text-blue-200">International Handshake Index</span>
                <h4 className="text-base font-extrabold uppercase tracking-tight">Inbyo Representative Offices</h4>
              </div>
              <button 
                type="button" 
                onClick={() => setLocationsOpen(false)}
                className="p-1 rounded bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Location selector */}
            <div className="p-6 space-y-6">
              <div className="flex border-b border-gray-100 pb-2">
                {Object.keys(officeDetails).map((name) => (
                  <button
                    key={name}
                    type="button"
                    onClick={() => setSelectedOffice(name)}
                    className={`flex-1 pb-2 font-sans text-xs font-extrabold uppercase tracking-wide cursor-pointer transition-colors ${
                      selectedOffice === name 
                        ? 'text-primary border-b-2 border-primary' 
                        : 'text-gray-400 hover:text-gray-600'
                    }`}
                  >
                    {name.split(' ')[0]}
                  </button>
                ))}
              </div>

              {/* Information Block */}
              <div className="space-y-5">
                <div className="text-slate-900 font-black text-xl font-sans uppercase">
                  {activeOffice.city}
                </div>

                <div className="space-y-3.5 text-xs font-semibold text-gray-500">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="h-4.5 w-4.5 text-primary shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{activeOffice.address}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock className="h-4.5 w-4.5 text-primary" />
                    <span>Local TZ: {activeOffice.tz}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <KeyRound className="h-4.5 w-4.5 text-primary" />
                    <span className="text-primary font-bold uppercase font-mono">{activeOffice.latency}</span>
                  </div>
                </div>
              </div>

              {/* Simulated Map Outline graphic */}
              <div className="relative h-28 bg-gray-950 rounded flex items-center justify-center p-4 border border-gray-800 text-center select-none overflow-hidden font-mono">
                {/* Radial laser lines */}
                <div className="absolute inset-0 bg-radial-gradient from-blue-500/10 via-transparent to-transparent"></div>
                <div className="relative text-[10px] text-green-500 font-semibold space-y-1">
                  <div>LATENCY PING Handshake: [OK]</div>
                  <div className="text-blue-400">Node Secure Key: SHA-256 [0xFF92B..]</div>
                </div>
              </div>

            </div>

            {/* Bottom acknowledgement */}
            <div className="bg-gray-50 border-t border-gray-150 px-6 py-4 flex justify-end">
              <button
                type="button"
                onClick={() => setLocationsOpen(false)}
                className="bg-primary text-white text-xs font-bold px-4 py-2 rounded tracking-tight cursor-pointer"
              >
                Acknowledge Node Location
              </button>
            </div>

          </div>
        </div>
      )}

      {/* General Legal detail modals */}
      {modalTitle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-md bg-white rounded-lg shadow-2xl overflow-hidden border border-gray-100 flex flex-col">
            <div className="bg-gray-50 border-b border-gray-100 px-6 py-4 flex items-center justify-between shrink-0 font-sans font-bold">
              <span className="text-gray-900 uppercase tracking-tight text-sm flex items-center gap-2">
                <ShieldAlert className="h-4 w-4 text-primary" /> {modalTitle}
              </span>
              <button 
                type="button" 
                onClick={() => { setModalTitle(''); setModalText(''); }}
                className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6 text-sm text-gray-500 font-medium leading-relaxed">
              {modalText}
            </div>
            <div className="bg-gray-50 border-t border-gray-100 p-4 flex justify-end">
              <button
                type="button"
                onClick={() => { setModalTitle(''); setModalText(''); }}
                className="bg-primary text-white text-xs font-bold px-4 py-2 rounded cursor-pointer"
              >
                Accept Directive
              </button>
            </div>
          </div>
        </div>
      )}

    </footer>
  );
}
