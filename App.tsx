import React, { useState, useRef, useEffect } from 'react';
import { 
  Shield, 
  Upload, 
  FileVideo, 
  Type as TextIcon, 
  ImageIcon, 
  RefreshCcw, 
  Search,
  Cpu,
  Mic,
  Activity,
  ChevronRight,
  Terminal,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ContentType, AnalysisState } from './types';
import { analyzeContent } from './services/geminiService';
import { ScanningAnimation } from './components/ScanningAnimation';
import { ResultCard } from './components/ResultCard';
import { ForensicInfo } from './components/ForensicInfo';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ContentType>(ContentType.IMAGE);
  const [scanMessage, setScanMessage] = useState('Initializing Pro Engine...');
  const [state, setState] = useState<AnalysisState>({
    isAnalyzing: false,
    result: null,
    error: null,
    previewUrl: null,
    textContent: ''
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (state.isAnalyzing) {
      const messages = [
        'Calculating Optical Flow...',
        'Scanning Frequency Domain...',
        'Extracting Temporal Noise...',
        'Probing Neural Masking...',
        'Analyzing Fluid Physics...',
        'Searching AI Signatures...',
        'Checking Geometric Drift...'
      ];
      let i = 0;
      const interval = setInterval(() => {
        setScanMessage(messages[i % messages.length]);
        i++;
      }, 1800);
      return () => clearInterval(interval);
    }
  }, [state.isAnalyzing]);

  const resetState = () => {
    setState({
      isAnalyzing: false,
      result: null,
      error: null,
      previewUrl: null,
      textContent: ''
    });
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const MAX_SIZE_MB = 4.5;
    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      setState(prev => ({ ...prev, error: `Vercel serverless limit exceeded. Files must be under ${MAX_SIZE_MB}MB.` }));
      return;
    }

    const previewUrl = URL.createObjectURL(file);
    setState(prev => ({ ...prev, previewUrl, isAnalyzing: true, error: null, result: null }));

    try {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = async () => {
        const base64 = (reader.result as string).split(',')[1];
        const result = await analyzeContent(activeTab, {
          base64,
          mimeType: file.type
        });
        setState(prev => ({ ...prev, result, isAnalyzing: false }));
      };
    } catch (err: any) {
      setState(prev => ({ ...prev, error: err.message, isAnalyzing: false }));
    }
  };

  const handleTextAnalysis = async () => {
    if (!state.textContent.trim()) return;
    
    setState(prev => ({ ...prev, isAnalyzing: true, error: null, result: null }));
    try {
      const result = await analyzeContent(ContentType.TEXT, state.textContent);
      setState(prev => ({ ...prev, result, isAnalyzing: false }));
    } catch (err: any) {
      setState(prev => ({ ...prev, error: err.message, isAnalyzing: false }));
    }
  };

  const triggerFileUpload = () => {
    fileInputRef.current?.click();
  };

  const getAcceptType = () => {
    switch(activeTab) {
      case ContentType.IMAGE: return "image/*";
      case ContentType.VIDEO: return "video/*";
      case ContentType.AUDIO: return "audio/*";
      default: return "*/*";
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] text-gray-200 forensic-grid selection:bg-indigo-500/30">
      {/* Decorative Scan Line */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="w-full h-[1px] bg-indigo-500/20 scan-line shadow-[0_0_15px_rgba(99,102,241,0.3)]"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-12 lg:py-24">
        {/* Navigation / Header Area */}
        <nav className="flex justify-between items-center mb-20 animate-in fade-in slide-in-from-top-4 duration-1000">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-600/20">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold font-display tracking-tight text-white">VeriLens</h2>
              <div className="flex items-center gap-2 text-[10px] font-mono text-indigo-400 uppercase tracking-widest">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse"></span>
                System Operational
              </div>
            </div>
          </div>
          

        </nav>

        {/* Hero Section */}
        <header className="mb-24 space-y-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400"
          >
            <Cpu className="w-3.5 h-3.5" />
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase font-mono">Gemini-3 Pro Forensics</span>
          </motion.div>
          
          <div className="max-w-3xl font-display">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-6xl lg:text-8xl font-bold tracking-tight text-white mb-8 leading-[0.9]"
            >
              Expose the <span className="text-transparent bg-clip-text bg-gradient-to-br from-indigo-400 to-blue-600">Synthetic</span> Identity
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-gray-400 text-xl font-light leading-relaxed max-w-xl"
            >
              High-fidelity deepfake detection for Kling, Luma, and character replacement. Real-time motion analysis powered by Gemini 3.0 Pro.
            </motion.p>
          </div>
        </header>

        {/* Main Analysis Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-32">
          {/* Controls - 4 cols */}
          <div className="lg:col-span-4 space-y-4">
            <div className="pro-card p-2">
              <div className="flex flex-col gap-1">
                {[
                  { id: ContentType.IMAGE, icon: ImageIcon, label: 'Image Analysis', desc: 'Diffusion & Noise' },
                  { id: ContentType.VIDEO, icon: FileVideo, label: 'Video Forensics', desc: 'Temporal Consistency' },
                  { id: ContentType.AUDIO, icon: Mic, label: 'Voice Cloning', desc: 'Spectral Frequency' },
                  { id: ContentType.TEXT, icon: TextIcon, label: 'LLM Detector', desc: 'Semantic Hallmarks' },
                ].map((tab) => (
                  <button 
                    key={tab.id}
                    onClick={() => { setActiveTab(tab.id); resetState(); }}
                    className={`flex items-center gap-4 p-4 rounded-2xl transition-all group ${activeTab === tab.id ? 'bg-indigo-600/10 border border-indigo-500/30' : 'hover:bg-gray-800/50'}`}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${activeTab === tab.id ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' : 'bg-gray-800 text-gray-500 group-hover:text-gray-300'}`}>
                      <tab.icon className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <div className={`text-sm font-bold ${activeTab === tab.id ? 'text-white' : 'text-gray-400'}`}>{tab.label}</div>
                      <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">{tab.desc}</div>
                    </div>
                    {activeTab === tab.id && <motion.div layoutId="active-indicator" className="ml-auto"><ChevronRight className="w-4 h-4 text-indigo-400" /></motion.div>}
                  </button>
                ))}
              </div>
            </div>

            <div className="pro-card p-6 bg-indigo-600/5 border-indigo-500/10">
              <div className="flex items-center gap-3 mb-4 text-indigo-400">
                <Terminal className="w-4 h-4" />
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest">Forensic Parameters</span>
              </div>
              <div className="space-y-4 text-sm text-gray-400">
                <div className="flex justify-between items-center pb-2 border-b border-gray-800">
                  <span>Sensitivity</span>
                  <span className="text-white font-mono text-xs">ULTRA</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-gray-800">
                  <span>Engine</span>
                  <span className="text-white font-mono text-xs">V3.42-FLASH</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Status</span>
                  <span className="text-indigo-400 font-mono text-xs animate-pulse">MONITORING</span>
                </div>
              </div>
            </div>
          </div>

          {/* Core Lab Area - 8 cols */}
          <div className="lg:col-span-8">
            <div className="pro-card min-h-[500px] flex flex-col glow-indigo">
              <div className="border-b border-gray-800 px-8 py-4 flex justify-between items-center bg-gray-900/40">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                  <span className="text-[10px] font-mono font-bold uppercase text-gray-500 tracking-widest">Active Laboratory Instance</span>
                </div>
                <div className="text-[10px] font-mono text-gray-600 uppercase">
                  ACTIVE_NODES: 08
                </div>
              </div>

              <div className="p-8 lg:p-12 flex-1 flex flex-col">
                <AnimatePresence mode="wait">
                  {activeTab === ContentType.TEXT ? (
                    <motion.div 
                      key="text-tab"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-6 flex-1 flex flex-col"
                    >
                      <textarea
                        value={state.textContent}
                        onChange={(e) => setState(prev => ({ ...prev, textContent: e.target.value }))}
                        placeholder="Paste text content for semantic AI-generation fingerprinting..."
                        className="w-full flex-1 p-8 bg-gray-950/50 border border-gray-800 rounded-2xl focus:ring-1 focus:ring-indigo-500 focus:border-transparent transition-all resize-none text-gray-200 placeholder:text-gray-600 outline-none font-mono text-sm leading-relaxed"
                      />
                      <div className="flex gap-4">
                        <button
                          onClick={handleTextAnalysis}
                          disabled={state.isAnalyzing || !state.textContent.trim()}
                          className="flex-1 py-5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl font-bold flex items-center justify-center gap-3 transition-all shadow-xl shadow-indigo-600/20 text-white"
                        >
                          {state.isAnalyzing ? (
                            <><RefreshCcw className="w-5 h-5 animate-spin" /> {scanMessage}</>
                          ) : (
                            <><Search className="w-5 h-5" /> Execute Semantic Analysis</>
                          )}
                        </button>
                        {state.result && (
                          <button
                            onClick={resetState}
                            className="py-5 px-6 bg-gray-800 border border-gray-700 hover:bg-gray-700 rounded-xl font-bold flex items-center justify-center transition-all text-white"
                            title="Clear Analysis"
                          >
                            <RefreshCcw className="w-5 h-5" />
                          </button>
                        )}
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div 
                      key="file-tab"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      className="space-y-8 flex-1 flex flex-col"
                    >
                      {!state.previewUrl ? (
                        <div 
                          onClick={triggerFileUpload}
                          className="group relative flex-1 cursor-pointer border border-dashed border-gray-800 hover:border-indigo-500/50 bg-gray-950/30 hover:bg-indigo-500/5 transition-all rounded-3xl flex flex-col items-center justify-center p-12 text-center"
                        >
                          <div className="w-20 h-20 rounded-2xl bg-gray-800 border border-gray-700 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500">
                            <Upload className="w-8 h-8 text-indigo-400 group-hover:text-white" />
                          </div>
                          <div className="space-y-2">
                            <h3 className="text-3xl font-bold font-display text-white italic">Import Evidence</h3>
                            <p className="text-gray-500 font-mono text-xs uppercase tracking-widest">Supports MP4, MOV, JPG, PNG (Max 4.5MB)</p>
                          </div>
                          <input 
                            type="file" 
                            ref={fileInputRef}
                            onChange={handleFileSelect}
                            className="hidden"
                            accept={getAcceptType()}
                          />
                        </div>
                      ) : (
                        <div className="relative group rounded-2xl overflow-hidden bg-gray-950 flex-1 flex items-center justify-center">
                          {state.isAnalyzing && <ScanningAnimation message={scanMessage} />}
                          
                          <div className="p-4 w-full h-full flex items-center justify-center">
                            {activeTab === ContentType.IMAGE && (
                              <img src={state.previewUrl} alt="Preview" className="max-h-[500px] object-contain rounded-lg" />
                            )}
                            {activeTab === ContentType.VIDEO && (
                              <video src={state.previewUrl} controls className="max-h-[500px] w-full rounded-lg" />
                            )}
                            {activeTab === ContentType.AUDIO && (
                              <div className="w-full p-12 text-center">
                                <Mic className="w-16 h-16 text-indigo-500 mx-auto mb-6 opacity-20" />
                                <audio src={state.previewUrl} controls className="w-full" />
                              </div>
                            )}
                          </div>

                          {!state.isAnalyzing && (
                            <button 
                              onClick={resetState}
                              className="absolute top-4 right-4 py-2 px-4 bg-gray-900/80 backdrop-blur border border-indigo-500/30 rounded-lg hover:bg-indigo-500/20 transition-all text-white flex items-center gap-2 text-xs font-mono shadow-lg"
                              title="Upload New Evidence"
                            >
                              <RefreshCcw className="w-4 h-4" /> NEW SCAN
                            </button>
                          )}
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>

                {state.error && (
                  <div className="mt-8 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-center gap-3 font-mono">
                    <Activity className="w-5 h-5 shrink-0" />
                    ERROR_CODE_0x04: {state.error}
                  </div>
                )}

                {state.result && <ResultCard result={state.result} />}
              </div>
            </div>
          </div>
        </div>

        {/* Global Forensic Info Card */}
        <div className="pro-card p-1">
          <div className="bg-[#0f172a] rounded-[22px] p-8 lg:p-16">
            <ForensicInfo />
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-32 pb-12 border-t border-gray-800 pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-indigo-500" />
            <span className="text-xl font-bold font-display text-white tracking-tighter">VeriLens</span>
            <span className="text-[10px] font-mono bg-gray-800 px-2 py-0.5 rounded text-gray-500">PRO_LAB_EDITION</span>
          </div>
          <div className="text-gray-500 text-xs font-mono">
            &copy; 2026 VERILENS CORE LABS. GLOBAL MEDIA AUTHENTICATION SYSTEM.
          </div>
          <div className="flex gap-6">
             <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
             <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">All Nodes Secure</span>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;
