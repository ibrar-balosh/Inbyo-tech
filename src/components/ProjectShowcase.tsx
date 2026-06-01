/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldAlert, Zap, TrendingUp, CheckCircle, Cpu, Network, Database, ChevronRight, X, ExternalLink } from 'lucide-react';
import { PROJECTS } from '../data';
import { ProjectCard } from '../types';

export default function ProjectShowcase() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectCard | null>(null);

  // Industry tags index list
  const categories = ['All', 'Fintech', 'Supply Chain', 'Cybersecurity'];

  return (
    <section id="work" className="py-24 lg:py-36 bg-gray-50/50 border-t border-b border-gray-100/80">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
          <span className="text-xs font-bold text-primary uppercase tracking-[0.2em] block mb-2 font-mono">
            Proven Case Studies
          </span>
          <h2 className="font-sans text-4xl lg:text-5xl font-black text-gray-900 uppercase">
            OUR REAL <span className="text-primary">WORK</span>
          </h2>
          <div className="h-1.5 w-24 bg-primary mx-auto mt-4 rounded-full"></div>
          <p className="font-sans text-base lg:text-lg text-gray-500 font-medium mt-6">
            From fintech disruptors to heavy industry titans, we build the foundations of the digital future.
          </p>

          {/* Filtering Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-10">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded font-sans text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
                  activeCategory === cat 
                    ? 'bg-primary text-white shadow-md shadow-primary/20' 
                    : 'bg-white hover:bg-gray-100/80 text-gray-600 border border-gray-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Real Work Mosaic Layout (Match image specs precisely) */}
        <motion.div 
          layout
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          
          {/* Main Huge Showcase Card - Omni-Channel Ledger Core (Always on left if matches category filter) */}
          <div className="lg:col-span-7 flex flex-col h-full w-full">
            <AnimatePresence mode="popLayout">
              {PROJECTS.filter(p => p.id === 'ledger').map(p => {
                // Ensure we don't display it if category doesn't match
                if (activeCategory !== 'All' && activeCategory !== 'Fintech') return null;

                return (
                  <motion.div
                    key={p.id}
                    layout
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.4 }}
                    onClick={() => setSelectedProject(p)}
                    className="group relative overflow-hidden rounded-lg aspect-[16/10] border border-gray-100 cursor-pointer shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 bg-gray-950 flex flex-col justify-end w-full"
                  >
                    {/* Ledger core Background illustration carefully hotlinked */}
                    <img 
                      alt="Omni-Channel Ledger Core" 
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] select-none opacity-85" 
                      src={p.imageUrl}
                      referrerPolicy="no-referrer"
                    />
                    {/* Subtle dark gradient mask overlay to guarantee high-contrast text rendering */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-90 group-hover:opacity-85 transition-opacity"></div>
                    
                    {/* Content Container */}
                    <div className="absolute bottom-0 left-0 p-8 lg:p-12 w-full space-y-4">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-white bg-primary px-3 py-1 rounded">
                        {p.category}
                      </span>
                      <h3 className="font-sans text-3xl lg:text-4xl font-black text-white uppercase leading-tight tracking-tight">
                        {p.title}
                      </h3>
                      <p className="font-sans text-sm text-gray-200 line-clamp-2 max-w-lg group-hover:text-white transition-colors">
                        {p.description}
                      </p>
                      <div className="flex items-center gap-2 text-xs font-bold text-blue-300">
                        <span>View Blueprint Design</span>
                        <ChevronRight className="h-3.5 w-3.5 group-hover:translate-x-1.5 transition-transform" />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Secondary Cards Grid Rack on Right Side */}
          <div className="lg:col-span-5 flex flex-col gap-8 h-full justify-between w-full">
            <AnimatePresence mode="popLayout">
              {PROJECTS.filter(p => p.id !== 'ledger').map(p => {
                // Bypass standard display constraints depending on filtering criteria
                if (activeCategory !== 'All' && activeCategory !== p.category) return null;

                return (
                  <motion.div
                    key={p.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.35 }}
                    onClick={() => setSelectedProject(p)}
                    className="group bg-white rounded-lg border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl hover:border-blue-100 transition-all duration-300 cursor-pointer hover:-translate-y-1 flex flex-col md:flex-row max-h-fit w-full"
                  >
                    {/* Horizontal visual teaser container */}
                    <div className="relative w-full md:w-2/5 aspect-video md:aspect-auto md:min-h-full min-h-[160px] bg-indigo-950 overflow-hidden shrink-0">
                      <img 
                        alt="" 
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 select-none opacity-90" 
                        src={p.imageUrl}
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-black/60 to-transparent"></div>
                    </div>

                    {/* Text summary elements */}
                    <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                      <div>
                        <span className="text-[9px] font-bold uppercase tracking-widest text-primary bg-blue-50 px-2 py-0.5 rounded">
                          {p.category}
                        </span>
                        <h3 className="font-sans text-xl font-extrabold text-gray-900 uppercase mt-2 group-hover:text-primary transition-colors">
                          {p.title}
                        </h3>
                        <p className="font-sans text-xs text-gray-500 font-medium mt-2 leading-relaxed">
                          {p.description}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 text-[11px] font-bold text-primary mt-4 select-none">
                        <span>Examine telemetry stats</span>
                        <ChevronRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

        </motion.div>

        {/* Blueprint & ROI Detailed Technical Modal Overlay */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
              {/* Dismiss overlay block */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0"
                onClick={() => setSelectedProject(null)}
              />

              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 25 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 25 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="w-full max-w-3xl bg-white rounded-lg shadow-2xl overflow-hidden flex flex-col max-h-[90vh] border border-gray-100 z-10"
                id="blueprint-modal"
              >
                
                {/* Modal Banner Top section */}
                <div className="relative h-48 bg-navy-dark overflow-hidden flex items-end shrink-0">
                  <img 
                    alt="" 
                    className="absolute inset-0 w-full h-full object-cover opacity-30 select-none" 
                    src={selectedProject.imageUrl}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/40 to-transparent"></div>
                  
                  <div className="relative p-8 w-full flex justify-between items-end">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono font-bold uppercase text-blue-300 tracking-widest bg-blue-500/20 px-2 py-0.5 rounded">
                        Case Study // {selectedProject.category}
                      </span>
                      <h4 className="font-sans text-2xl lg:text-3xl font-black text-white uppercase tracking-tight">
                        {selectedProject.title}
                      </h4>
                    </div>
                    
                    <button
                      type="button"
                      onClick={() => setSelectedProject(null)}
                      className="p-1 px-2 rounded-md bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer self-start"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                {/* Modal Body Scroll Space */}
                <div className="flex-1 overflow-y-auto p-8 space-y-8">
                  
                  {/* Challenge description segment */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-amber-600 uppercase tracking-wide font-mono">
                      <ShieldAlert className="h-4 w-4" /> The Enterprise Challenge
                    </div>
                    <p className="font-sans text-sm text-gray-600 leading-relaxed font-normal">
                      {selectedProject.challenge}
                    </p>
                  </div>

                  {/* Implementation engineered solution segment */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-wide font-mono">
                      <Cpu className="h-4 w-4" /> Engineered Solution Deployment
                    </div>
                    <p className="font-sans text-sm text-gray-700 leading-relaxed font-medium bg-blue-50/20 border border-blue-50 p-4 rounded">
                      {selectedProject.solution}
                    </p>
                  </div>

                  {/* Certified Business ROI Impact Grid */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-xs font-bold text-green-600 uppercase tracking-wide font-mono">
                      <TrendingUp className="h-4 w-4" /> Hard Core Performance Impact (ROI)
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4">
                      {selectedProject.metrics.map((m, i) => (
                        <div key={i} className="bg-gray-50 border border-gray-100 rounded p-4 text-center">
                          <div className="text-2xl font-black text-primary tracking-tight font-sans">
                            {m.value}
                          </div>
                          <div className="text-[10px] text-gray-500 font-extrabold uppercase mt-1">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech Stack Implementation block */}
                  <div className="space-y-2">
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-wide font-mono">
                      System Architecture Components
                    </div>
                    <div className="flex flex-wrap gap-2.5">
                      {selectedProject.techStack.map(stack => (
                        <span key={stack} className="bg-gray-100/80 border border-gray-100 font-mono text-[11px] text-gray-600 px-3 py-1 rounded">
                          {stack}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Modal Sticky Bottom Actions */}
                <div className="bg-gray-50 border-t border-gray-100 px-8 py-5 flex items-center justify-between shrink-0">
                  <span className="text-[11px] text-gray-400 font-medium">
                    Verified by Inbyo QA Auditor // June 2024
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="bg-primary hover:bg-primary-dark text-white text-xs font-bold px-5 py-2.5 rounded tracking-tight cursor-pointer"
                  >
                    Acknowledge Blueprint
                  </button>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
