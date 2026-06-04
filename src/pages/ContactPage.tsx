import React from 'react';
import { motion } from 'motion/react';
import { ABSTRACT_SHARDS } from '../data';

export default function ContactPage() {
  return (
    <div className="relative min-h-[80vh] flex flex-col bg-white overflow-hidden py-24 lg:py-36">
      {/* Decorative subtle tech shards background */}
      <div className="absolute right-0 top-1/4 w-1/3 opacity-20 select-none pointer-events-none z-0 hidden lg:block">
        <img 
          alt="Abstract Tech Shards" 
          className="w-full h-auto object-contain scale-110 translate-x-12" 
          src={ABSTRACT_SHARDS}
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-12 relative z-10 w-full flex-1 flex flex-col">
        {/* Page Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-16 lg:mb-24"
        >
          <span className="text-xs font-bold text-primary uppercase tracking-[0.2em] block mb-2 font-mono">
            // Secure Handshake
          </span>
          <h1 className="font-sans text-4xl sm:text-6xl font-black tracking-tight text-gray-950 uppercase leading-none">
            CONTACT <span className="text-primary">US</span>
          </h1>
          <div className="h-1.5 w-24 bg-primary mt-4 rounded-full"></div>
          <p className="font-sans text-base lg:text-lg text-gray-500 font-medium mt-6 leading-relaxed">
            Establish transmission coordinates. Reach out to our engineering office to initiate technical assessments or solution architectures.
          </p>
        </motion.div>

        {/* Blank Theme Wireframe Section Placeholders */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 flex-1">
          {/* Details placeholder (left) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="border border-dashed border-gray-200 bg-gray-50/40 p-8 rounded-lg space-y-6">
              <div className="font-mono text-[9px] font-bold text-gray-300 uppercase tracking-widest">
                // SYSTEM_COORDINATES
              </div>
              <div className="space-y-4">
                {[1, 2, 3].map((num) => (
                  <div key={num} className="flex gap-4 items-start">
                    <div className="w-8 h-8 rounded-full bg-gray-150 flex items-center justify-center shrink-0">
                      <div className="w-2.5 h-2.5 rounded-full bg-gray-300"></div>
                    </div>
                    <div className="space-y-2 flex-1 pt-1">
                      <div className="h-3 w-1/3 bg-gray-200 rounded"></div>
                      <div className="h-3.5 w-2/3 bg-gray-100 rounded"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Form placeholder (right) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="border border-gray-150 p-8 rounded-lg space-y-6">
              <div className="font-mono text-[9px] font-bold text-gray-300 uppercase tracking-widest">
                // INTAKE_TRANSMISSION_FORM
              </div>
              {/* Form elements styled as skeleton layout wires */}
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="h-3 w-20 bg-gray-100 rounded"></div>
                    <div className="h-10 w-full bg-gray-50 border border-gray-150 rounded"></div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-3 w-20 bg-gray-100 rounded"></div>
                    <div className="h-10 w-full bg-gray-50 border border-gray-150 rounded"></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="h-3 w-32 bg-gray-100 rounded"></div>
                  <div className="h-10 w-full bg-gray-50 border border-gray-150 rounded"></div>
                </div>
                <div className="space-y-2">
                  <div className="h-3 w-24 bg-gray-100 rounded"></div>
                  <div className="h-28 w-full bg-gray-50 border border-gray-150 rounded"></div>
                </div>
                <div className="pt-4">
                  <div className="h-11 w-36 bg-gray-200 rounded"></div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
