import React, { useState, useEffect } from 'react';
import { Share2, Zap, Shield, Globe, Cpu, Server, Activity, Network } from 'lucide-react';
import { motion } from 'framer-motion';

function App() {
  const [nodes, setNodes] = useState(Array.from({ length: 8 }, (_, i) => ({ id: i, active: true })));

  return (
    <div className="min-h-screen bg-[#020408] text-slate-400 p-8 font-mono">
      <header className="flex justify-between items-center mb-16 max-w-6xl mx-auto w-full">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-600 rounded-lg shadow-lg shadow-blue-600/20">
            <Network className="text-white" size={24} />
          </div>
          <h1 className="text-xl font-black text-white tracking-tighter">HOLO<span className="text-blue-500">MESH</span></h1>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10 text-[10px] font-bold uppercase tracking-widest text-slate-500">
            <Shield size={14} className="text-blue-400" /> Decentralized
          </div>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-md text-xs font-bold hover:bg-blue-500 transition">Optimize Mesh</button>
        </div>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
        <div className="lg:col-span-3 glass-card bg-white/1 border-white/5 p-12 min-h-[500px] relative overflow-hidden flex items-center justify-center">
          {/* Simulated Mesh Network Visualization */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-500/5 to-transparent"></div>
          
          <div className="relative w-full h-full flex items-center justify-center">
            {nodes.map((node, i) => {
              const angle = (i / nodes.length) * 2 * Math.PI;
              const x = Math.cos(angle) * 150;
              const y = Math.sin(angle) * 150;
              
              return (
                <motion.div 
                  key={node.id}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  style={{ transform: `translate(${x}px, ${y}px)` }}
                  className="absolute"
                >
                  <div className="w-12 h-12 bg-[#020408] border border-blue-500/30 rounded-full flex items-center justify-center group cursor-pointer hover:border-blue-500 transition-all duration-500">
                    <Server size={20} className="text-blue-400 group-hover:scale-110 transition" />
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-[#020408] animate-pulse"></div>
                  </div>
                  <div className="absolute top-14 left-1/2 -translate-x-1/2 text-[8px] font-bold text-slate-700 uppercase whitespace-nowrap">Node_{1024 + i}</div>
                </motion.div>
              );
            })}
            
            {/* Center Hub */}
            <div className="w-24 h-24 bg-blue-600/10 border-2 border-blue-500/20 rounded-full flex items-center justify-center backdrop-blur-3xl">
              <Globe className="text-blue-500 animate-[spin_10s_linear_infinite]" size={40} />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="glass-card p-6 bg-blue-500/5 border-blue-500/10">
            <h3 className="text-[10px] font-bold text-blue-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <Zap size={16} /> Mesh Status
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xs">Active Nodes</span>
                <span className="text-xs font-bold text-white">8 / 8</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs">Network Latency</span>
                <span className="text-xs font-bold text-white">4.2ms</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs">Peer Strength</span>
                <span className="text-xs font-bold text-white">99.8%</span>
              </div>
            </div>
          </div>

          <div className="glass-card p-6 flex-1 bg-white/2 border-white/5">
            <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-6">Traffic Analysis</h3>
            <div className="space-y-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="flex flex-col gap-2">
                  <div className="flex justify-between text-[8px] font-bold uppercase">
                    <span>Relay_{i}</span>
                    <span className="text-blue-400">820 MB/s</span>
                  </div>
                  <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${60 + i * 10}%` }} className="h-full bg-blue-600"></motion.div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 bg-white/5 rounded-2xl border border-white/5 flex items-start gap-3">
            <Activity size={16} className="text-blue-400 mt-1 shrink-0" />
            <p className="text-[10px] text-slate-500 leading-relaxed italic">
              Mesh networks are highly resilient; even if a central hub fails, nodes can relay information to each other autonomously.
            </p>
          </div>
        </div>
      </main>

      <footer className="mt-12 text-center text-[8px] font-bold text-slate-700 uppercase tracking-[0.4em]">
        HoloMesh Infrastructure • Vitarn Networks • 2026
      </footer>
    </div>
  );
}

export default App;
