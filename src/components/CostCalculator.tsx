'use client';

import { useState, useEffect } from 'react';
import { 
  Monitor, ShoppingBag, Layers, Search, Shield, Zap, 
  ArrowRight, Check, RefreshCcw, Mail,
  Terminal, Code, Database, Bug, Cpu,
  Briefcase
} from 'lucide-react';
import { useView } from '@/context/ViewContext';

// --- DATA CONFIGURATION (Moved OUTSIDE component to prevent infinite loops) ---

// 1. BUSINESS DATA (Client Facing)
const businessData: any = {
  categories: {
    business: { min: 4000, max: 6000, label: "Business Websites", icon: <Briefcase /> },
    ecommerce: { min: 5000, max: 7000, label: "E-commerce Site", icon: <ShoppingBag /> },
    web: { min: 3000, max: 5000, label: "Web Application", icon: <Monitor /> }
  },
  complexity: {
    basic: { val: 1, label: "Startup (1-5 Pages)" },
    pro: { val: 1.2, label: "Growth (5-8 Pages)" },
    enterprise: { val: 1.5, label: "Scale (10+ Pages)" }
  },
  addons: {
    seo: { price: 1000, label: "Basic SEO", icon: <Search size={18} /> },
    fast: { price: 500, label: "Speed Opt.", icon: <Zap size={18} /> },
    secure: { price: 1000, label: "SSL & Security", icon: <Shield size={18} /> }
  }
};

// 2. DEVELOPER DATA (Tech/Outsourcing Facing)
const developerData: any = {
  categories: {
    component: { min: 3000, max: 5000, label: "UI Components", icon: <Code /> },
    api: { min: 4000, max: 6000, label: "API Integration", icon: <Database /> },
    debug: { min: 2000, max: 4000, label: "Bug Fixing", icon: <Bug /> }
  },
  complexity: {
    basic: { val: 1, label: "v1.0 (MVP)" },
    pro: { val: 1.2, label: "v2.0 (Scalable)" },
    enterprise: { val: 1.5, label: "Production Ready" }
  },
  addons: {
    ts: { price: 1000, label: "TypeScript", icon: <Terminal size={18} /> },
    test: { price: 500, label: "Unit Tests", icon: <Shield size={18} /> },
    doc: { price: 500, label: "Documentation", icon: <Layers size={18} /> }
  }
};

export default function CostCalculator() {
  const { mode } = useView();

  // Select active data based on mode
  const activeData = mode === 'business' ? businessData : developerData;
  
  const themeColors = mode === 'business' 
    ? { 
        bg: "bg-white/60", 
        border: "border-white/60", 
        text: "text-slate-900",
        gradient: "from-blue-600 to-purple-600",
        button: "bg-slate-900",
        font: "font-sans"
      }
    : { 
        bg: "bg-[#0D1117]/90", 
        border: "border-gray-700", 
        text: "text-gray-100",
        gradient: "from-green-500 to-emerald-600",
        button: "bg-green-700",
        font: "font-mono"
      };

  // --- STATE ---
  const [step, setStep] = useState(1);
  const [category, setCategory] = useState<string | null>(null);
  const [complexity, setComplexity] = useState<string>('basic');
  const [addons, setAddons] = useState<string[]>([]);
  const [total, setTotal] = useState({ min: 0, max: 0 });
  const [showResult, setShowResult] = useState(false);

  // --- CALCULATION LOGIC ---
  useEffect(() => {
    // Safety Check: If no category is selected, OR if the category doesn't exist in the current mode
    // (e.g. switching from Business 'landing' to Developer mode where 'landing' doesn't exist)
    if (!category || !activeData.categories[category]) {
        return;
    }

    let min = activeData.categories[category].min;
    let max = activeData.categories[category].max;

    // Apply Complexity
    min *= activeData.complexity[complexity].val;
    max *= activeData.complexity[complexity].val;

    // Add Addons
    addons.forEach(addon => {
      // Safety check for addons too
      if (activeData.addons[addon]) {
        min += activeData.addons[addon].price;
        max += activeData.addons[addon].price;
      }
    });

    setTotal({ min: Math.round(min), max: Math.round(max) });
  }, [category, complexity, addons, activeData]); // activeData is now stable because objects are outside component

  const toggleAddon = (key: string) => {
    if (addons.includes(key)) setAddons(prev => prev.filter(item => item !== key));
    else setAddons(prev => [...prev, key]);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumSignificantDigits: 3 }).format(amount);
  };

  // Reset when mode changes
  useEffect(() => {
    setStep(1);
    setCategory(null);
    setAddons([]);
    setShowResult(false);
    setComplexity('basic'); // Reset complexity too
  }, [mode]);

  return (
    <section className={`py-20 relative overflow-hidden transition-colors duration-700 ${themeColors.font}`} id="estimator">
      
      {/* Dynamic Backgrounds */}
      {mode === 'business' ? (
        <>
          <div className="absolute top-1/2 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl -z-10"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -z-10"></div>
        </>
      ) : (
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] -z-10"></div>
      )}

      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${themeColors.text}`}>
            {mode === 'business' ? 'Investment ' : 'Dev_Cost '}
            <span className={`text-transparent bg-clip-text bg-gradient-to-r ${themeColors.gradient}`}>
              {mode === 'business' ? 'Estimator' : '<Calculator />'}
            </span>
          </h2>
          <p className={mode === 'business' ? "text-slate-500" : "text-gray-400"}>
            {mode === 'business' ? "Get a ballpark figure for your project." : "// Initialize project cost estimation sequence"}
          </p>
        </div>

        <div className={`${themeColors.bg} backdrop-blur-xl border ${themeColors.border} rounded-3xl shadow-2xl overflow-hidden relative min-h-[500px] flex flex-col transition-colors duration-500`}>
          
          {/* Progress Bar */}
          <div className={`h-2 w-full ${mode === 'business' ? 'bg-slate-100' : 'bg-gray-800'}`}>
            <div 
              className={`h-full transition-all duration-500 bg-gradient-to-r ${themeColors.gradient}`}
              style={{ width: showResult ? '100%' : `${(step / 3) * 100}%` }}
            ></div>
          </div>

          <div className="p-8 md:p-12 flex-1 flex flex-col justify-center">
            
            {/* STEP 1: CATEGORY */}
            {!showResult && step === 1 && (
              <div className="animate-fade-in-up">
                <h3 className={`text-2xl font-bold mb-8 text-center ${themeColors.text}`}>
                  {mode === 'business' ? 'What are we building?' : 'Select Module Type:'}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {Object.entries(activeData.categories).map(([key, data]: any) => (
                    <button
                      key={key}
                      onClick={() => { setCategory(key); setStep(2); }}
                      className={`group p-6 rounded-2xl border-2 transition-all text-left flex flex-col gap-4 items-center ${
                        mode === 'business' 
                          ? 'border-slate-300 hover:border-blue-500 hover:bg-blue-50/50' 
                          : 'border-gray-700 hover:border-green-500 hover:bg-green-900/20'
                      }`}
                    >
                      <div className={`w-12 h-12 rounded-full shadow-sm flex items-center justify-center transition-all group-hover:scale-110 ${
                        mode === 'business' 
                          ? 'bg-white text-slate-600 group-hover:text-blue-600' 
                          : 'bg-gray-800 text-green-400 group-hover:text-green-300'
                      }`}>
                        {data.icon}
                      </div>
                      <span className={`font-bold ${themeColors.text}`}>{data.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 2: COMPLEXITY */}
            {!showResult && step === 2 && (
              <div className="animate-fade-in-up">
                <h3 className={`text-2xl font-bold mb-8 text-center ${themeColors.text}`}>
                  {mode === 'business' ? 'How big is the vision?' : 'Define Scope:'}
                </h3>
                <div className="space-y-4 max-w-lg mx-auto">
                  {Object.entries(activeData.complexity).map(([key, data]: any) => (
                    <button
                      key={key}
                      onClick={() => setComplexity(key)}
                      className={`w-full p-5 rounded-xl border-2 transition-all flex items-center justify-between ${
                        complexity === key 
                          ? (mode === 'business' ? 'border-purple-500 bg-purple-50 text-purple-900' : 'border-green-500 bg-green-900/30 text-green-400')
                          : (mode === 'business' ? 'border-slate-100 hover:border-slate-300 text-slate-600' : 'border-gray-700 hover:border-gray-500 text-gray-400')
                      }`}
                    >
                      <span className="font-medium">{data.label}</span>
                      {complexity === key && <Check className={`w-5 h-5 ${mode === 'business' ? 'text-purple-600' : 'text-green-500'}`} />}
                    </button>
                  ))}
                </div>
                <div className="mt-8 text-center flex gap-4 justify-center">
                  <button onClick={() => setStep(1)} className="text-slate-400 hover:text-slate-600 font-medium">Back</button>
                  <button 
                    onClick={() => setStep(3)}
                    className={`px-8 py-3 text-white rounded-xl flex items-center gap-2 transition-transform hover:scale-105 ${themeColors.button}`}
                  >
                    Next Step <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: ADDONS */}
            {!showResult && step === 3 && (
              <div className="animate-fade-in-up">
                <h3 className={`text-2xl font-bold mb-8 text-center ${themeColors.text}`}>
                  {mode === 'business' ? 'Power-ups & Boosters' : 'Dependencies & Addons:'}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
                  {Object.entries(activeData.addons).map(([key, data]: any) => (
                    <button
                      key={key}
                      onClick={() => toggleAddon(key)}
                      className={`p-4 rounded-xl border-2 transition-all flex items-center gap-4 ${
                        addons.includes(key)
                          ? (mode === 'business' ? 'border-blue-500 bg-blue-50 text-blue-900' : 'border-green-500 bg-green-900/30 text-green-400')
                          : (mode === 'business' ? 'border-slate-100 hover:border-slate-300 text-slate-600' : 'border-gray-700 hover:border-gray-500 text-gray-400')
                      }`}
                    >
                      <div className={`p-2 rounded-lg ${
                        mode === 'business'
                         ? (addons.includes(key) ? 'bg-blue-200 text-blue-700' : 'bg-slate-100')
                         : (addons.includes(key) ? 'bg-green-800 text-green-300' : 'bg-gray-800')
                      }`}>
                        {data.icon}
                      </div>
                      <span className="font-medium">{data.label}</span>
                    </button>
                  ))}
                </div>
                <div className="mt-8 text-center flex gap-4 justify-center">
                  <button onClick={() => setStep(2)} className="text-slate-400 hover:text-slate-600 font-medium">Back</button>
                  <button 
                    onClick={() => setShowResult(true)}
                    className={`px-8 py-3 bg-gradient-to-r ${themeColors.gradient} text-white font-bold rounded-xl shadow-lg hover:scale-105 transition-all`}
                  >
                    {mode === 'business' ? 'See Estimation' : 'Compile Estimate'}
                  </button>
                </div>
              </div>
            )}

            {/* RESULT VIEW */}
            {showResult && (
              <div className="text-center animate-fade-in-up max-w-2xl mx-auto w-full">
                <div className={`mb-6 inline-block p-4 rounded-full border ${
                  mode === 'business' ? 'bg-green-50 text-green-600 border-green-100' : 'bg-green-900/20 text-green-400 border-green-800'
                }`}>
                   {mode === 'business' ? <Zap className="w-8 h-8 mx-auto animate-pulse" /> : <Cpu className="w-8 h-8 mx-auto animate-pulse" />}
                </div>
                
                <h3 className="text-xl font-medium text-slate-500 mb-2">
                  {mode === 'business' ? 'Estimated Investment Range' : 'Projected Cost Analysis'}
                </h3>
                
                <div className={`text-4xl md:text-5xl font-black mb-6 tracking-tight ${themeColors.text}`}>
                   {formatCurrency(total.min)} <span className="text-slate-400">-</span> {formatCurrency(total.max)}
                </div>

                {/* LEAD MAGNET: Email Capture */}
                <div className={`p-1 rounded-2xl shadow-xl bg-gradient-to-br ${themeColors.gradient}`}>
                  <div className={`${mode === 'business' ? 'bg-white' : 'bg-[#0D1117]'} rounded-xl p-6 md:p-8`}>
                     <h4 className={`${mode === 'business' ? 'text-slate-900' : 'text-white'} font-bold text-lg mb-4 flex items-center justify-center gap-2`}>
                       <Mail size={18} /> Lock this price & Get a Breakdown
                     </h4>
                     <div className="flex flex-col sm:flex-row gap-3">
                       <input 
                         type="email" 
                         placeholder="Enter your email address" 
                         className={`flex-1 px-4 py-3 rounded-lg border focus:outline-none ${
                           mode === 'business' 
                             ? 'bg-slate-50 border-slate-200 text-slate-900 focus:border-blue-500' 
                             : 'bg-gray-800 border-gray-700 text-white focus:border-green-500'
                         }`}
                       />
                       <button className={`px-6 py-3 font-bold rounded-lg transition-colors text-white ${
                         mode === 'business' ? 'bg-blue-600 hover:bg-blue-500' : 'bg-green-600 hover:bg-green-500'
                       }`}>
                         Send Quote
                       </button>
                     </div>
                     <p className="text-xs text-slate-500 mt-4 italic">
                       *This is an estimation. Final price may vary based on specific requirements
                     </p>
                  </div>
                </div>

                <button 
                  onClick={() => { setShowResult(false); setStep(1); setCategory(null); setAddons([]); }}
                  className="mt-8 text-slate-400 hover:text-slate-600 flex items-center gap-2 mx-auto text-sm"
                >
                  <RefreshCcw size={14} /> {mode === 'business' ? 'Start Over' : 'Reset Sequence'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}