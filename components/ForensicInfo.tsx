import React, { useState } from 'react';
import { HelpCircle, ChevronRight, ChevronDown, ChevronUp, Zap, BookOpen, ShieldCheck, Activity, Target, BrainCircuit, Waves } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FAQItemProps {
  question: string;
  answer: string;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-800 last:border-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left hover:text-indigo-400 transition-all group"
      >
        <span className="font-semibold text-white tracking-tight group-hover:translate-x-1 transition-transform">{question}</span>
        <div className={`p-1 rounded-md transition-all ${isOpen ? 'bg-indigo-600 text-white rotate-180' : 'bg-gray-800 text-gray-500'}`}>
          <ChevronDown className="w-4 h-4" />
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="pb-6 text-gray-400 text-sm leading-relaxed max-w-2xl font-light">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const ForensicInfo: React.FC = () => {
  return (
    <section className="space-y-32">
      {/* Visual Tech Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-bold uppercase tracking-widest font-mono">
              <Activity className="w-3 h-3" /> Core Technology V-3.4
            </div>
            <h2 className="text-4xl lg:text-6xl font-bold font-display tracking-tight text-white leading-[1.1]">
              Engineered for <span className="italic font-light">Precision</span> Analysis
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed max-w-xl">
              Advanced neural video models like Kling 3.0 create realistic motion, but they leave trace artifacts in the temporal domain. VeriLens uses Gemini-3 Pro's multimodal reasoning to catch what static scanners miss.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { icon: Target, title: 'Geometric Drift', color: 'text-blue-500', bg: 'bg-blue-500/10' },
              { icon: BrainCircuit, title: 'Neural Masking', color: 'text-indigo-500', bg: 'bg-indigo-500/10' },
              { icon: Waves, title: 'Spectral Audio', color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
              { icon: Activity, title: 'Temporal Flow', color: 'text-red-500', bg: 'bg-red-500/10' },
            ].map((item, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-gray-900/50 border border-gray-800 flex items-center gap-4 group hover:border-gray-700 transition-colors">
                <div className={`w-10 h-10 rounded-xl ${item.bg} flex items-center justify-center shrink-0`}>
                  <item.icon className={`w-5 h-5 ${item.color}`} />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-gray-400 group-hover:text-gray-200">{item.title}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="relative">
           <div className="pro-card p-8 lg:p-12 relative overflow-hidden bg-gradient-to-br from-indigo-600/10 to-blue-600/5">
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-indigo-500/20 rounded-full blur-[100px]"></div>
              <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-blue-500/10 rounded-full blur-[100px]"></div>
              
              <div className="relative z-10 space-y-8">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-600/30">
                    <BookOpen className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold font-display text-white">Laboratory Guide</h3>
                    <p className="text-[10px] font-mono text-indigo-400 uppercase tracking-widest font-bold">Standard Operating Procedures</p>
                  </div>
                </div>

                <div className="space-y-1">
                  <FAQItem 
                    question="How does VeriLens handle high-motion video?" 
                    answer="Traditional detection fails when subjects move rapidly. We analyze the consistency of 'Optical Flow'—checking if high-contrast edges and background textures stay physically accurate during camera rotation and character movement." 
                  />
                  <FAQItem 
                    question="What are Synthetic Semantic Hallmarks?" 
                    answer="AI-written text often follows predictable patterns of sentence structure and word frequency. Our detector uses Gemini's deep reasoning to identify these invisible stylistic fingerprints." 
                  />
                  <FAQItem 
                    question="Detection of 'Voice Cloning' Artifacts?" 
                    answer="Spectral analysis identifies inconsistencies in breath patterns and high-frequency noise that AI voice models typically fail to replicate correctly, especially during emotional peaks." 
                  />
                </div>
                

              </div>
           </div>
        </div>
      </div>
    </section>
  );
};
