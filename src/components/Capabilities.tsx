/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Layers, Code, Brain, ArrowRight, ShieldCheck, Cpu, Database, CheckCircle2, ChevronRight, X } from 'lucide-react';
import { CAPABILITIES, ABSTRACT_SHARDS } from '../data';
import { CapabilityCard } from '../types';

interface CapabilitiesProps {
  onContactClick: () => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Capabilities({ onContactClick }: CapabilitiesProps) {
  const [selectedCapability, setSelectedCapability] = useState<CapabilityCard | null>(null);

  return (
    <section id="services" className="relative py-24 lg:py-36 bg-white overflow-hidden">
      {/* Decorative subtle tech shards hotlink background */}
      <div className="absolute right-0 top-1/4 w-1/3 opacity-30 select-none pointer-events-none z-0 hidden lg:block">
        <img 
          alt="Abstract Tech Shards" 
          className="w-full h-auto object-contain scale-110 translate-x-12" 
          src={ABSTRACT_SHARDS}
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 lg:mb-24">
          <div className="max-w-2xl">
            <span className="text-xs font-bold text-primary uppercase tracking-[0.2em] block mb-2 font-mono">
              Engineered Competence
            </span>
            <h2 className="font-sans text-4xl lg:text-5xl font-black tracking-tight text-black uppercase leading-tight">
              CORE <br/>
              <span className="text-primary">CAPABILITIES</span>
            </h2>
            <div className="h-1.5 w-24 bg-primary mt-4 rounded-full"></div>
            <p className="font-sans text-base lg:text-lg text-gray-500 font-medium mt-6 leading-relaxed">
              Our engineering expertise spans the entire tech stack, delivering resilient solutions designed for the demands of modern enterprise environments.
            </p>
          </div>

          <button
            type="button"
            onClick={onContactClick} 
            className="group flex items-center gap-3 font-sans text-sm font-bold text-primary border-b-2 border-primary/20 hover:border-primary pb-2 transition-all cursor-pointer self-start lg:self-end"
          >
            EXPLORE ALL SERVICES 
            <ArrowRight className="h-4 w-4 group-hover:translate-x-2 transition-transform duration-300" />
          </button>
        </div>

        {/* 3 Capabilities Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {CAPABILITIES.map((cap) => {
            return (
              <motion.div
                key={cap.id}
                id={`cap-card-${cap.id}`}
                variants={cardVariants}
                onClick={() => setSelectedCapability(cap)}
                className="group relative bg-white border border-gray-100 hover:border-primary p-8 rounded-lg cursor-pointer transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1.5 flex flex-col justify-between min-h-[380px]"
              >
                <div>
                  {/* Decorative faint background tag */}
                  <div className="absolute top-6 right-6 font-mono text-[10px] font-bold text-gray-300 uppercase tracking-widest select-none">
                    // 0{cap.id === 'cloud' ? '1' : cap.id === 'dev' ? '2' : '3'}
                  </div>

                  {/* Icon Frame */}
                  <div className="h-14 w-14 bg-blue-50 text-primary group-hover:bg-primary group-hover:text-white rounded flex items-center justify-center transition-all duration-300 mb-8 shadow-sm">
                    {cap.id === 'cloud' && <Layers className="h-7 w-7" />}
                    {cap.id === 'dev' && <Code className="h-7 w-7" />}
                    {cap.id === 'ai' && <Brain className="h-7 w-7" />}
                  </div>

                  {/* Text Details */}
                  <h3 className="font-sans text-2xl font-extrabold tracking-tight text-gray-900 uppercase mb-4">
                    {cap.title}
                  </h3>
                  <p className="font-sans text-sm text-gray-500 leading-relaxed font-medium mb-6">
                    {cap.description}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-xs font-bold text-primary group-hover:text-primary-dark select-none mt-auto">
                  <span>Diagnostic Deep Dive</span>
                  <ChevronRight className="h-3 w-3 group-hover:translate-x-1.5 transition-transform" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Dynamic Service Deep Dive Dialog (Interactive Bottom/Side Drawer) */}
        <AnimatePresence>
          {selectedCapability && (
            <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/60 backdrop-blur-sm p-0 md:p-4">
              {/* Overlay background close wrapper */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0"
                onClick={() => setSelectedCapability(null)}
              />

              <motion.div 
                initial={{ x: "100%", opacity: 0.9 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: "100%", opacity: 0.9 }}
                transition={{ type: "spring", damping: 30, stiffness: 350 }}
                className="w-full max-w-2xl h-full md:h-[95vh] bg-white rounded-none md:rounded-lg shadow-2xl overflow-y-auto flex flex-col border border-gray-100 z-10"
                id="deep-dive-pane"
              >
                {/* Drawer Header representation */}
                <div className="sticky top-0 bg-white border-b border-gray-100 px-8 py-6 flex items-center justify-between z-10">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-blue-100 text-primary rounded flex items-center justify-center">
                      {selectedCapability.id === 'cloud' && <Layers className="h-5 w-5" />}
                      {selectedCapability.id === 'dev' && <Code className="h-5 w-5" />}
                      {selectedCapability.id === 'ai' && <Brain className="h-5 w-5" />}
                    </div>
                    <div>
                      <h4 className="font-sans text-lg font-bold text-gray-900 uppercase tracking-tight">
                        {selectedCapability.title}
                      </h4>
                      <span className="text-[10px] font-mono font-bold text-primary uppercase tracking-wider block">
                        Enterprise Suite Service
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedCapability(null)}
                    className="p-2 rounded hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
                    aria-label="Close deep dive"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Drawer Content */}
                <div className="p-8 space-y-8 flex-1">
                  <div>
                    <h5 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 font-mono">Overview Description</h5>
                    <p className="font-sans text-sm text-gray-600 leading-relaxed font-normal">
                      {selectedCapability.longDescription}
                    </p>
                  </div>

                  {/* Features Check Items */}
                  <div>
                    <h5 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 font-mono">Engineered Deliverables</h5>
                    <div className="space-y-3.5">
                      {selectedCapability.features.map((feature, i) => (
                        <div key={i} className="flex gap-3 items-start">
                          <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                          <span className="font-sans text-sm text-gray-700 font-medium">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technology Implementation Stack */}
                  <div>
                    <h5 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 font-mono">Validated Architecture Stack</h5>
                    <div className="flex flex-wrap gap-2">
                      {selectedCapability.techStack.map((tech) => (
                        <span 
                          key={tech} 
                          className="bg-gray-50 border border-gray-100 px-3 py-1.5 rounded font-mono text-xs text-gray-600 font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Standard SLA Pledge */}
                  <div className="bg-blue-50/50 border border-blue-100 rounded p-6 space-y-3.5">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="h-5 w-5 text-primary" />
                      <span className="text-xs font-bold text-primary uppercase tracking-wider">Inbyo SLA Guarantee</span>
                    </div>
                    <p className="text-xs text-gray-500 leading-relaxed font-medium">
                      All cloud fabrics, customs components, and enterprise AI installations carry our formal double-reconciliation assurance. We guarantee 99.9% availability, standard continuous audits, and response metrics within 15 minutes of anomaly triggers.
                    </p>
                  </div>
                </div>

                {/* Consultation trigger inside modal */}
                <div className="sticky bottom-0 bg-gray-50 border-t border-gray-100 p-6 flex flex-col sm:flex-row items-center justify-between gap-4 z-10">
                  <div className="text-xs text-gray-500 font-medium">
                    Challenge our team with your business scale.
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCapability(null);
                      onContactClick();
                    }}
                    className="bg-primary hover:bg-primary-dark text-white text-xs font-bold px-5 py-2.5 rounded tracking-tight w-full sm:w-auto text-center cursor-pointer"
                  >
                    Schedule Solution Architect Consultation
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
