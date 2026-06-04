import React from 'react';
import { motion } from 'motion/react';
import { ABSTRACT_SHARDS } from '../data';

export default function AboutPage() {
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
            // Core Identity
          </span>
          <h1 className="font-sans text-4xl sm:text-6xl font-black tracking-tight text-gray-950 uppercase leading-none">
            ABOUT <span className="text-primary">US</span>
          </h1>
          <div className="h-1.5 w-24 bg-primary mt-4 rounded-full"></div>
          <p className="font-sans text-base lg:text-lg text-gray-500 font-medium mt-6 leading-relaxed">
            We are architects of performance-driven technology. Engineering scalable systems, resilient infrastructure, and machine-learning execution environments for progressive enterprises.
          </p>
        </motion.div>

        {/* Blank Theme Wireframe Section Placeholders */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center flex-1">
          {/* Text block skeletons */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6 border-l-2 border-gray-100 pl-8"
          >
            <div className="space-y-4">
              <div className="h-5 w-1/3 bg-gray-100 rounded"></div>
              <div className="space-y-2">
                <div className="h-4 w-full bg-gray-100 rounded"></div>
                <div className="h-4 w-5/6 bg-gray-100 rounded"></div>
                <div className="h-4 w-4/5 bg-gray-100 rounded"></div>
              </div>
            </div>

            <div className="space-y-4 pt-4">
              <div className="h-5 w-1/4 bg-gray-100 rounded"></div>
              <div className="space-y-2">
                <div className="h-4 w-full bg-gray-100 rounded"></div>
                <div className="h-4 w-11/12 bg-gray-100 rounded"></div>
                <div className="h-4 w-2/3 bg-gray-100 rounded"></div>
              </div>
            </div>
          </motion.div>

          {/* Graphics/Pillars skeleton */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-2 gap-6"
          >
            {[1, 2, 3, 4].map((i) => (
              <div 
                key={i} 
                className="border border-dashed border-gray-200 bg-gray-50/50 p-6 rounded-lg min-h-[160px] flex flex-col justify-between"
              >
                <div className="font-mono text-[9px] font-bold text-gray-300 uppercase tracking-widest">// VALUE_NODE_0{i}</div>
                <div className="space-y-2">
                  <div className="h-4 w-3/4 bg-gray-150 rounded"></div>
                  <div className="h-3 w-1/2 bg-gray-100 rounded"></div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
