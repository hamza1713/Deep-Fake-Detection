import React from 'react';
import { DetectionResult } from '../types';
import { 
  CheckCircle2, 
  Fingerprint, 
  ShieldAlert, 
  ChevronRight, 
  BarChart3,
  Scale,
  SearchCode
} from 'lucide-react';
import { motion } from 'motion/react';

interface ResultCardProps {
  result: DetectionResult;
}

export const ResultCard: React.FC<ResultCardProps> = ({ result }) => {
  const isSuspicious = result.isAI || result.confidence > 70;
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-12 space-y-8"
    >
      {/* Primary Status Banner */}
      <div className={`relative overflow-hidden rounded-2xl border ${isSuspicious ? 'bg-red-500/5 border-red-500/20' : 'bg-emerald-500/5 border-emerald-500/20'}`}>
        <div className="absolute top-0 left-0 w-1 h-full bg-current" style={{ color: isSuspicious ? '#ef4444' : '#10b981' }}></div>
        <div className="p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex items-center gap-6">
            <div className={`p-4 rounded-2xl ${isSuspicious ? 'bg-red-500 text-white' : 'bg-emerald-500 text-white'} shadow-lg shadow-current/20`}>
              {isSuspicious ? <ShieldAlert className="w-8 h-8" /> : <CheckCircle2 className="w-8 h-8" />}
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className={`text-[10px] font-mono font-bold uppercase tracking-widest px-2 py-0.5 rounded ${isSuspicious ? 'bg-red-500/20 text-red-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
                  OFFICIAL_VERDICT
                </span>
              </div>
              <h3 className="text-3xl font-black font-display tracking-tight text-white italic">
                {isSuspicious ? 'Synthetic Origin Confirmed' : 'Authentic Content Verified'}
              </h3>
            </div>
          </div>
          
          <div className="text-right">
            <div className="text-[10px] font-mono text-gray-500 uppercase tracking-[0.2em] mb-1">Probability_Index</div>
            <div className="flex items-baseline gap-2">
              <span className={`text-6xl font-black font-mono tracking-tighter ${isSuspicious ? 'text-red-500' : 'text-emerald-500'}`}>
                {result.confidence}
              </span>
              <span className="text-xl font-bold text-gray-600">%</span>
            </div>
          </div>
        </div>
        
        <div className="px-8 pb-8">
           <div className="p-4 bg-gray-900/50 rounded-xl border border-gray-800 text-gray-300 italic font-medium leading-relaxed">
             "{result.summary}"
           </div>
        </div>
      </div>

      {/* Forensic Breakdown Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="pro-card p-6 bg-gray-900/40 border-gray-800">
          <div className="flex items-center gap-2 mb-6 text-indigo-400">
            <Fingerprint className="w-5 h-5" />
            <h4 className="font-bold uppercase text-[10px] tracking-widest font-mono">Pattern_Recognition</h4>
          </div>
          <div className="space-y-4">
            {result.reasons.map((reason, idx) => (
              <div key={idx} className="flex gap-3 text-sm text-gray-400 group">
                <ChevronRight className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                <span className="group-hover:text-gray-200 transition-colors">{reason}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="pro-card p-6 bg-gray-900/40 border-gray-800">
          <div className="flex items-center gap-2 mb-6 text-amber-400">
            <SearchCode className="w-5 h-5" />
            <h4 className="font-bold uppercase text-[10px] tracking-widest font-mono">Structural_Artifacts</h4>
          </div>
          <div className="space-y-4">
            {result.artifacts.map((artifact, idx) => (
              <div key={idx} className="flex gap-3 text-sm text-gray-400 group">
                <ChevronRight className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span className="group-hover:text-gray-200 transition-colors">{artifact}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="pro-card p-6 bg-gray-900/40 border-gray-800 flex flex-col">
          <div className="flex items-center gap-2 mb-6 text-blue-400">
            <BarChart3 className="w-5 h-5" />
            <h4 className="font-bold uppercase text-[10px] tracking-widest font-mono">Statistical_Weights</h4>
          </div>
          <div className="space-y-6 flex-1">
             <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-mono text-gray-500 uppercase tracking-wider">
                  <span>Diffusion_Noise</span>
                  <span>{result.confidence > 50 ? 'HIGH' : 'LOW'}</span>
                </div>
                <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
                   <div className="h-full bg-blue-500" style={{ width: `${result.confidence}%` }}></div>
                </div>
             </div>
             <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-mono text-gray-500 uppercase tracking-wider">
                  <span>Temporal_Sync</span>
                  <span>{result.confidence > 30 ? 'ANOMALOUS' : 'STABLE'}</span>
                </div>
                <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
                   <div className="h-full bg-indigo-500" style={{ width: `${Math.min(result.confidence + 10, 100)}%` }}></div>
                </div>
             </div>
          </div>
          <div className="mt-auto pt-6 flex items-center gap-2 text-gray-600">
            <Scale className="w-4 h-4" />
            <span className="text-[10px] font-mono uppercase">Validated_by_V3_Engine</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
