import React from 'react';
import { motion } from 'motion/react';
import { ABSTRACT_SHARDS } from '../data';

export default function ServicesPage() {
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
            // Catalog Index
          </span>
          <h1 className="font-sans text-4xl sm:text-6xl font-black tracking-tight text-gray-950 uppercase leading-none">
            OUR <span className="text-primary">SERVICES</span>
          </h1>
          <div className="h-1.5 w-24 bg-primary mt-4 rounded-full"></div>
          <p className="font-sans text-base lg:text-lg text-gray-500 font-medium mt-6 leading-relaxed">
            High-performance infrastructure pipelines, robust architectural frameworks, and advanced predictive intelligence systems designed to optimize critical business workloads.
          </p>
        </motion.div>

        {/* Blank Theme Wireframe Grid Placeholders */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 flex-1"
        >
          {[1, 2, 3].map((num) => (
            <div 
              key={num} 
              className="border border-dashed border-gray-200 rounded-lg p-8 min-h-[350px] flex flex-col justify-between relative bg-gray-50/30"
            >
              {/* Header placeholder */}
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div className="w-12 h-12 rounded bg-gray-100/80 border border-gray-200 flex items-center justify-center">
                    <span className="font-mono text-xs text-gray-400 font-bold">0{num}</span>
                  </div>
                  <div className="font-mono text-[9px] font-bold text-gray-300 uppercase tracking-widest">
                    // NODE_SVC_0{num}
                  </div>
                </div>

                {/* Simulated heading and text skeleton lines */}
                <div className="h-6 w-3/4 bg-gray-100 rounded"></div>
                <div className="space-y-2 pt-2">
                  <div className="h-3 w-full bg-gray-100 rounded"></div>
                  <div className="h-3 w-5/6 bg-gray-100 rounded"></div>
                  <div className="h-3 w-2/3 bg-gray-100 rounded"></div>
                </div>
              </div>

              {/* Bottom detail placeholder */}
              <div className="border-t border-gray-150 pt-4 flex items-center justify-between mt-auto">
                <div className="h-3.5 w-24 bg-gray-150 rounded"></div>
                <div className="h-4 w-4 rounded-full bg-gray-200"></div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
