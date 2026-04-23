import React, { useState } from 'react';
import { Leaf, Recycle, Award, BarChart, Camera, Info, Droplets, Trash2, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [points, setPoints] = useState(1240);
  const [classification, setClassification] = useState(null);

  const startScan = () => {
    setClassification("Scanning...");
    setTimeout(() => {
      setClassification({ item: "Plastic Bottle", conf: "98%", carbon: "0.2kg", pts: 15 });
      setPoints(p => p + 15);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#f7f9f7] text-slate-700 p-8 font-sans">
      <header className="flex justify-between items-center mb-16 max-w-6xl mx-auto w-full">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-600/20">
            <Leaf className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 uppercase">Waste<span className="text-emerald-600">Wise</span></h1>
            <p className="text-[10px] text-emerald-600 uppercase tracking-widest font-bold">AI Circular Economy</p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 px-5 py-2.5 bg-emerald-50 rounded-full border border-emerald-100 text-emerald-700">
            <Award size={18} />
            <span className="text-sm font-bold">{points} ECO POINTS</span>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-12 rounded-[40px] shadow-xl shadow-emerald-900/5 border border-emerald-50 relative overflow-hidden flex flex-col items-center justify-center gap-8 min-h-[450px]">
            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-50/50 to-transparent"></div>
            
            <div className={`w-40 h-40 rounded-full border-4 border-emerald-100 flex items-center justify-center bg-emerald-50/30 ${classification === "Scanning..." ? "animate-pulse" : ""}`}>
              <Camera size={64} className="text-emerald-600" />
            </div>

            <div className="text-center relative z-10">
              <h2 className="text-2xl font-black text-slate-900 mb-2 uppercase">Classification Engine</h2>
              <p className="text-xs text-slate-400 font-medium uppercase tracking-widest">Identify & Recycle for Rewards</p>
            </div>

            <button 
              onClick={startScan}
              disabled={classification === "Scanning..."}
              className="px-12 py-4 bg-emerald-600 text-white rounded-2xl font-bold text-sm hover:bg-emerald-700 transition shadow-lg shadow-emerald-600/20 relative z-10"
            >
              {classification === "Scanning..." ? "ANALYZING..." : "START AI SCAN"}
            </button>
          </div>

          <AnimatePresence>
            {classification && typeof classification === 'object' && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6"
              >
                {[
                  { label: 'Detected', value: classification.item, icon: <Trash2 /> },
                  { label: 'Confidence', value: classification.conf, icon: <ShieldCheck /> },
                  { label: 'Carbon Offset', value: classification.carbon, icon: <Droplets /> },
                ].map((item, i) => (
                  <div key={i} className="bg-white p-6 rounded-3xl border border-emerald-50 shadow-sm flex flex-col gap-1">
                    <div className="text-emerald-600 mb-2">{item.icon}</div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{item.label}</span>
                    <span className="text-lg font-black text-slate-900">{item.value}</span>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="space-y-6">
          <div className="bg-emerald-900 p-10 rounded-[40px] text-white shadow-xl shadow-emerald-900/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10"><Recycle size={120} /></div>
            <h3 className="text-sm font-bold uppercase tracking-widest mb-6 relative z-10">Your Impact</h3>
            <div className="space-y-8 relative z-10">
              <div>
                <p className="text-4xl font-black mb-1">12.4 KG</p>
                <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest">Total Carbon Saved</p>
              </div>
              <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                <motion.div initial={{ width: 0 }} animate={{ width: '65%' }} className="h-full bg-emerald-400"></motion.div>
              </div>
              <p className="text-xs text-emerald-100/50 leading-relaxed italic">
                "You're in the top 5% of recyclers in your district. Keep it up!"
              </p>
            </div>
          </div>

          <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">Eco Tips</h3>
            <div className="space-y-4">
              {[
                { text: 'Rinse plastic before recycling.', icon: <Droplets size={16} /> },
                { text: 'Electronic waste needs special bins.', icon: <Info size={16} /> },
                { text: 'Points can be redeemed for public transit.', icon: <Award size={16} /> },
              ].map((tip, i) => (
                <div key={i} className="flex items-center gap-3 p-3 hover:bg-emerald-50 rounded-2xl transition group">
                  <div className="text-emerald-600 group-hover:scale-110 transition">{tip.icon}</div>
                  <span className="text-xs font-medium text-slate-600">{tip.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
