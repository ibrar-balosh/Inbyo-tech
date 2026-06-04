import React from 'react';
import { motion } from 'motion/react';
import { ABSTRACT_SHARDS } from '../data';

export default function BlogPage() {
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
            // Tech Logs & Articles
          </span>
          <h1 className="font-sans text-4xl sm:text-6xl font-black tracking-tight text-gray-950 uppercase leading-none">
            OUR <span className="text-primary">BLOG</span>
          </h1>
          <div className="h-1.5 w-24 bg-primary mt-4 rounded-full"></div>
          <p className="font-sans text-base lg:text-lg text-gray-500 font-medium mt-6 leading-relaxed">
            Technical updates, deep dives into network architecture, system telemetry, and modular engineering guidelines.
          </p>
        </motion.div>

        {/* Blank Theme Wireframe Grid Placeholders */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 flex-1"
        >
          {[1, 2, 3, 4].map((num) => (
            <div 
              key={num} 
              className="border border-dashed border-gray-200 rounded-lg p-8 min-h-[250px] flex flex-col justify-between relative bg-gray-50/30"
            >
              {/* Header placeholder */}
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <div className="h-3 w-16 bg-blue-50 border border-primary/20 rounded font-mono text-[8px] font-bold text-primary text-center py-0.5">
                      ARTICLE_0{num}
                    </div>
                  </div>
                  <div className="font-mono text-[9px] font-bold text-gray-300 uppercase tracking-widest">
                    // LOG_ENTRY_0{num}
                  </div>
                </div>

                {/* Simulated heading and text skeleton lines */}
                <div className="h-6 w-5/6 bg-gray-100 rounded"></div>
                <div className="space-y-2 pt-2">
                  <div className="h-3 w-full bg-gray-100 rounded"></div>
                  <div className="h-3 w-4/5 bg-gray-100 rounded"></div>
                </div>
              </div>

              {/* Bottom detail placeholder */}
              <div className="border-t border-gray-150 pt-4 flex items-center justify-between mt-auto">
                <div className="h-3 w-20 bg-gray-150 rounded"></div>
                <div className="h-3.5 w-16 bg-gray-100 rounded"></div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
