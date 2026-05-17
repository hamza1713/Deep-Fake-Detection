import React from 'react';
import { motion } from 'motion/react';

interface ScanningAnimationProps {
  message?: string;
}

export const ScanningAnimation: React.FC<ScanningAnimationProps> = ({ message }) => {
  return (
    <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden flex flex-col justify-between p-4">
      {/* Scanner Beam */}
      <motion.div 
        animate={{ y: ['0%', '1000%', '0%'] }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        className="w-full h-1 bg-indigo-500/50 shadow-[0_0_20px_rgba(99,102,241,0.8)] z-20"
      />
      
      {/* Dynamic Grid */}
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#6366f1_1px,transparent_1px),linear-gradient(to_bottom,#6366f1_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      
      {/* Radar Circles */}
      <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
        <motion.div 
          animate={{ scale: [1, 2], opacity: [0.5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-32 h-32 border border-indigo-500 rounded-full"
        />
        <motion.div 
          animate={{ scale: [1, 1.5], opacity: [0.3, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
          className="w-48 h-48 border border-indigo-500 rounded-full"
        />
      </div>

      {/* Forensic Corner Markers */}
      <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-indigo-500/50"></div>
      <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-indigo-500/50"></div>
      <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-indigo-500/50"></div>
      <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-indigo-500/50"></div>
      
      {/* Data Readout Overlay */}
      <div className="absolute top-8 left-8 space-y-2">
        <div className="flex items-center gap-2">
          <div className="w-1 h-1 bg-indigo-400"></div>
          <div className="text-[8px] font-mono text-indigo-400 uppercase tracking-widest">SCAN_FREQ: 14.2GHz</div>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-1 h-1 bg-indigo-400"></div>
          <div className="text-[8px] font-mono text-indigo-400 uppercase tracking-widest">NOISE_OFFSET: +0.42</div>
        </div>
      </div>

      {/* Dynamic Scanning Message */}
      {message && (
        <div className="absolute bottom-8 left-0 right-0 flex justify-center">
          <div className="px-4 py-2 bg-indigo-950/80 border border-indigo-500/30 rounded-lg backdrop-blur flex items-center gap-3 shadow-lg shadow-indigo-900/20">
            <motion.div 
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-2 h-2 rounded-full bg-indigo-400"
            />
            <span className="text-xs font-mono text-indigo-300 uppercase tracking-wider">{message}</span>
          </div>
        </div>
      )}
    </div>
  );
};
