/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import Navbar from './components/Navbar';
import Capabilities from './components/Capabilities';
import ProjectShowcase from './components/ProjectShowcase';
import SystemMonitor from './components/SystemMonitor';
import ContactScheduler from './components/ContactScheduler';
import Footer from './components/Footer';
import ServicesPage from './pages/ServicesPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import BlogPage from './pages/BlogPage';
import BlogDetailPage from './pages/BlogDetailPage';
import { HERO_BG } from './data';
import { Sparkles, Eye, EyeOff } from 'lucide-react';

export default function App() {
  const [isSchedulerOpen, setIsSchedulerOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState<'home' | 'services' | 'about' | 'contact' | 'blog'>('home');
  const [selectedBlogSlug, setSelectedBlogSlug] = useState<string | null>(null);
  
  // Custom high-tech ambient mouse glowing trace tracking state variables
  const [useGlowTrace, setUseGlowTrace] = useState(true);
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });

  // Handle ambient cursor position tracker logic
  useEffect(() => {
    if (!useGlowTrace) return;

    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [useGlowTrace]);

  // Smooth scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  // Handle section jump clean scrolling behaviors
  const handleSectionScroll = (id: string) => {
    if (currentPage !== 'home') {
      setCurrentPage('home');
      setTimeout(() => {
        const targetElement = document.getElementById(id);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 150);
    } else {
      const targetElement = document.getElementById(id);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <div className="relative min-h-screen bg-white text-gray-900 select-none overflow-x-hidden selection:bg-primary selection:text-white">
      
      {/* High tech ambient cursors trace if enabled */}
      {useGlowTrace && (
        <div 
          className="fixed inset-0 pointer-events-none z-50 transition-transform duration-100 ease-out custom-cursor-glow"
          style={{
            // Pass standard CSS custom variables for background glow representation
            ['--x' as any]: `${mousePos.x}px`,
            ['--y' as any]: `${mousePos.y}px`
          }}
        />
      )}

      {/* Navigation Header bar and callbacks */}
      <Navbar 
        onContactClick={() => setIsSchedulerOpen(true)}
        onSectionClick={handleSectionScroll}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      />

      <main>
        {currentPage === 'home' && (
          <>
            {/* SECTION 1: HERO CONTAINER SCREEN */}
            <section 
              id="hero" 
              className="relative min-h-[90vh] flex flex-col items-center justify-center text-center overflow-hidden bg-white"
            >
              {/* Background overlay graphic hotlinked */}
              <div className="absolute inset-0 z-0 overflow-hidden select-none pointer-events-none">
                <img 
                  alt="Deep network background digital map" 
                  className="absolute w-full h-full object-cover opacity-35 scale-105 pointer-events-none" 
                  src={HERO_BG}
                  referrerPolicy="no-referrer"
                />
                {/* Grainy Noise filter on landing card */}
                <div className="absolute inset-0 bg-white/10 mix-blend-overlay"></div>
                {/* Soft border gradient mask */}
                <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-white"></div>
              </div>

              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-5xl px-6 relative z-10 py-20 flex flex-col items-center justify-center space-y-10"
              >
                
                {/* Innovation Badge Tag */}
                <motion.div 
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-blue-50/50"
                >
                  <span className="h-2 w-2 rounded-full bg-primary animate-pulse"></span>
                  <span className="text-primary font-sans text-xs font-bold uppercase tracking-[0.25em] font-mono">
                    Innovation Labs 2024
                  </span>
                </motion.div>

                {/* Title heading matches exact typography guidelines */}
                <motion.h1 
                  initial={{ letterSpacing: "-0.04em", opacity: 0, y: 15 }}
                  animate={{ letterSpacing: "-0.02em", opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
                  className="font-sans text-5xl sm:text-7xl lg:text-8xl font-black text-gray-950 leading-[0.95] tracking-tighter uppercase max-w-4xl"
                >
                  PRECISION IN <br className="hidden sm:block" />
                  EVERY <span className="text-primary italic font-serif lowercase tracking-normal">PIXEL</span>
                </motion.h1>

                {/* Sub-text Slogan wrapper */}
                <motion.p 
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45, duration: 0.6 }}
                  className="font-sans text-base sm:text-lg lg:text-xl text-gray-500 font-medium max-w-2xl leading-relaxed"
                >
                  We engineer high-performance digital ecosystems for global industry leaders. <br className="hidden md:block"/>
                  Scalable architecture meets relentless aesthetic precision.
                </motion.p>

                {/* CTAs Button Row wrapper */}
                <motion.div 
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.6 }}
                  className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
                >
                  <button 
                    type="button"
                    onClick={() => setIsSchedulerOpen(true)}
                    className="bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded text-base font-extrabold tracking-tight shadow-lg shadow-primary/25 hover:shadow-primary/10 transition-all cursor-pointer w-full sm:w-auto text-center"
                  >
                    GET STARTED
                  </button>
                  <button 
                    type="button" 
                    onClick={() => handleSectionScroll('work')}
                    className="bg-gray-150 hover:bg-gray-200 text-gray-700 px-8 py-4 rounded text-base font-extrabold tracking-tight transition-all cursor-pointer w-full sm:w-auto text-center"
                  >
                    VIEW PORTFOLIO
                  </button>
                </motion.div>
              </motion.div>
            </section>

            {/* SECTION 2: CORE CAPABILITIES PANEL */}
            <Capabilities onContactClick={() => setIsSchedulerOpen(true)} />

            {/* SECTION 3: WORK PORTFOLIO AND Blueprints */}
            <ProjectShowcase />

            {/* SECTION 4: THE INBYO ADVANTAGE & Live telemetry Monitor */}
            <SystemMonitor />

            {/* SECTION 5: FINAL UPGRADE CALL TO ACTION PANEL matches screenshot layout */}
            <section className="py-24 max-w-7xl mx-auto px-6 lg:px-12">
              <motion.div 
                initial={{ opacity: 0, scale: 0.96, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="bg-primary p-12 sm:p-20 rounded-lg text-center relative overflow-hidden shadow-2xl space-y-8"
              >
                {/* Subtle background graphics decoration */}
                <div className="absolute -right-16 -top-16 w-80 h-80 bg-white/5 rounded-full blur-xl pointer-events-none select-none"></div>
                <div className="absolute -left-16 -bottom-16 w-80 h-80 bg-white/5 rounded-full blur-xl pointer-events-none select-none"></div>

                <h2 className="font-sans text-3xl sm:text-5xl font-black text-white uppercase tracking-tighter leading-none max-w-3xl mx-auto">
                  READY TO UPGRADE <br />
                  YOUR INFRASTRUCTURE?
                </h2>
                
                <p className="text-blue-100 text-sm sm:text-base max-w-xl mx-auto leading-relaxed font-semibold">
                  Schedule a technical discovery session with our lead architects today and unlock your digital potential.
                </p>

                <button 
                  type="button"
                  onClick={() => setIsSchedulerOpen(true)}
                  className="bg-white hover:bg-gray-50 text-primary hover:-translate-y-0.5 shadow-xl transition-all font-sans text-sm font-extrabold px-10 py-4 rounded uppercase tracking-tight cursor-pointer"
                >
                  Consult an Expert
                </button>
              </motion.div>
            </section>
          </>
        )}

        {currentPage === 'services' && <ServicesPage />}
        {currentPage === 'about' && <AboutPage />}
        {currentPage === 'contact' && <ContactPage />}
        {currentPage === 'blog' && !selectedBlogSlug && (
          <BlogPage onBlogSelect={(slug) => setSelectedBlogSlug(slug)} />
        )}
        {currentPage === 'blog' && selectedBlogSlug && (
          <BlogDetailPage 
            slug={selectedBlogSlug} 
            onBack={() => {
              setSelectedBlogSlug(null);
              window.scrollTo({ top: 0 });
            }} 
            onContactClick={() => setIsSchedulerOpen(true)}
            onSelectBlog={(slug) => setSelectedBlogSlug(slug)}
          />
        )}
      </main>

      {/* FOOTER & LOCATIONS CONSOLE MAPS */}
      <Footer 
        onContactClick={() => setIsSchedulerOpen(true)}
        onSectionClick={handleSectionScroll}
        currentPage={currentPage}
        onPageChange={(page) => {
          setCurrentPage(page as any);
          if (page !== 'blog') setSelectedBlogSlug(null);
        }}
      />

      {/* INTAKE CONSULTING SCHEDULE FORM OVERLAY */}
      <ContactScheduler 
        isOpen={isSchedulerOpen}
        onClose={() => setIsSchedulerOpen(false)}
      />

      {/* Ambient Trace control corner widget */}
      <div className="fixed bottom-4 left-4 z-40 hidden md:flex items-center gap-2 bg-white/90 border border-gray-100 p-2 rounded shadow-md text-xs font-semibold text-gray-500 font-mono">
        <Sparkles className="h-3 w-3 text-primary" />
        <span>Glow Cursor:</span>
        <button 
          type="button" 
          onClick={() => setUseGlowTrace(!useGlowTrace)}
          className={`px-1.5 py-0.5 rounded text-[10px] font-bold uppercase cursor-pointer ${
            useGlowTrace ? 'bg-primary text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
          }`}
          title="Toggle ambient background trace following your mouse coordinates"
        >
          {useGlowTrace ? 'ON' : 'OFF'}
        </button>
      </div>

    </div>
  );
}
