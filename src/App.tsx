/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Cloud, 
  Database, 
  Server, 
  Shield, 
  Zap, 
  Code2, 
  Copy, 
  Check, 
  ChevronRight, 
  Activity,
  Layers,
  Cpu,
  Globe
} from 'lucide-react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { terraformCode, TerraformFile } from './constants';
import { cn } from './lib/utils';

export default function App() {
  const [selectedFile, setSelectedFile] = useState<TerraformFile>(terraformCode[0]);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(selectedFile.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-zinc-100 font-sans selection:bg-emerald-500/30">
      {/* Header */}
      <header className="border-b border-white/5 bg-[#0A0A0B]/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.3)]">
              <Zap className="w-5 h-5 text-black fill-current" />
            </div>
            <span className="font-bold text-lg tracking-tight">SneakerDrop <span className="text-emerald-500">Architect</span></span>
          </div>
          <div className="flex items-center gap-6">
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-400">
              <a href="#architecture" className="hover:text-white transition-colors">Architecture</a>
              <a href="#terraform" className="hover:text-white transition-colors">Terraform</a>
              <a href="#scaling" className="hover:text-white transition-colors">Scaling Strategy</a>
            </nav>
            <button className="bg-white text-black px-4 py-2 rounded-full text-sm font-bold hover:bg-emerald-400 transition-all active:scale-95">
              Deploy Stack
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Hero Section */}
        <section className="mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs font-bold uppercase tracking-wider mb-6">
              <Activity className="w-3 h-3" />
              High-Concurrency Infrastructure
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 leading-[0.9]">
              Scale from 100 to <span className="text-emerald-500">50,000</span> users in seconds.
            </h1>
            <p className="text-xl text-zinc-400 leading-relaxed mb-8">
              A production-ready Terraform codebase designed for limited-edition sneaker drops. 
              Zero-downtime scaling, edge caching, and serverless database capacity.
            </p>
          </motion.div>

          {/* Architecture Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {[
              { icon: Globe, title: "Edge Delivery", desc: "CloudFront CDN caches frontend assets at 400+ edge locations globally.", color: "text-blue-400" },
              { icon: Cpu, title: "Elastic Compute", desc: "ECS Fargate scales tasks horizontally based on real-time traffic metrics.", color: "text-emerald-400" },
              { icon: Database, title: "Serverless DB", desc: "Aurora Serverless v2 scales ACUs automatically to handle peak IOPS.", color: "text-purple-400" },
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-emerald-500/30 transition-all group"
              >
                <item.icon className={cn("w-8 h-8 mb-4 transition-transform group-hover:scale-110", item.color)} />
                <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Terraform Explorer */}
        <section id="terraform" className="mb-20">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold tracking-tight mb-2">Terraform Codebase</h2>
              <p className="text-zinc-400">Complete AWS infrastructure as code.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* File List */}
            <div className="lg:col-span-4 space-y-2">
              {terraformCode.map((file) => (
                <button
                  key={file.name}
                  onClick={() => setSelectedFile(file)}
                  className={cn(
                    "w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between group",
                    selectedFile.name === file.name 
                      ? "bg-emerald-500/10 border-emerald-500/50 text-white" 
                      : "bg-white/5 border-white/5 text-zinc-400 hover:bg-white/10 hover:border-white/20"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <Code2 className={cn("w-5 h-5", selectedFile.name === file.name ? "text-emerald-500" : "text-zinc-500")} />
                    <span className="font-medium">{file.name}</span>
                  </div>
                  <ChevronRight className={cn("w-4 h-4 transition-transform", selectedFile.name === file.name ? "translate-x-1" : "opacity-0")} />
                </button>
              ))}
            </div>

            {/* Code Viewer */}
            <div className="lg:col-span-8">
              <div className="rounded-2xl border border-white/10 bg-[#0D0D0E] overflow-hidden shadow-2xl">
                <div className="px-6 py-4 border-b border-white/5 flex items-center justify-between bg-white/5">
                  <div className="flex items-center gap-4">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-500/50" />
                      <div className="w-3 h-3 rounded-full bg-amber-500/50" />
                      <div className="w-3 h-3 rounded-full bg-emerald-500/50" />
                    </div>
                    <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest">{selectedFile.name}</span>
                  </div>
                  <button 
                    onClick={handleCopy}
                    className="flex items-center gap-2 text-xs font-bold text-zinc-400 hover:text-white transition-colors"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                    {copied ? "COPIED" : "COPY CODE"}
                  </button>
                </div>
                <div className="p-6">
                  <p className="text-sm text-zinc-400 mb-4 italic font-serif">
                    // {selectedFile.description}
                  </p>
                  <div className="max-h-[500px] overflow-auto custom-scrollbar">
                    <SyntaxHighlighter 
                      language="hcl" 
                      style={atomDark}
                      customStyle={{ 
                        background: 'transparent', 
                        padding: 0,
                        fontSize: '14px',
                        lineHeight: '1.6'
                      }}
                    >
                      {selectedFile.content}
                    </SyntaxHighlighter>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Scaling Strategy Section */}
        <section id="scaling" className="mb-20">
          <div className="p-8 md:p-12 rounded-[2rem] bg-gradient-to-br from-emerald-500/20 via-transparent to-transparent border border-emerald-500/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
              <Layers className="w-64 h-64 text-emerald-500" />
            </div>
            
            <div className="relative z-10 max-w-3xl">
              <h2 className="text-4xl font-bold tracking-tight mb-6">The Architect's Scaling Playbook</h2>
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500 flex-shrink-0 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                    <Zap className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Pre-Warming Strategy</h4>
                    <p className="text-zinc-400 leading-relaxed">
                      For a known spike at noon, we don't just wait for auto-scaling. We use scheduled scaling to ramp up the ECS service to 100 tasks 15 minutes before the drop, ensuring the system is "warm" and ready for the initial burst.
                    </p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-zinc-800 flex-shrink-0 flex items-center justify-center border border-white/10">
                    <Shield className="w-6 h-6 text-emerald-500" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Database Connection Pooling</h4>
                    <p className="text-zinc-400 leading-relaxed">
                      With 200+ backend tasks, database connections can become a bottleneck. We implement RDS Proxy to pool connections, allowing thousands of concurrent backend threads to share a smaller set of database connections efficiently.
                    </p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-zinc-800 flex-shrink-0 flex items-center justify-center border border-white/10">
                    <Cloud className="w-6 h-6 text-emerald-500" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Throttling & Queueing</h4>
                    <p className="text-zinc-400 leading-relaxed">
                      To protect the database from being overwhelmed, we use API Gateway Throttling and an SQS-based queue for checkout processing. This ensures that even if traffic exceeds 50k/min, the system degrades gracefully rather than crashing.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <Zap className="w-6 h-6 text-emerald-500" />
            <span className="font-bold">SneakerDrop Architect</span>
          </div>
          <p className="text-zinc-500 text-sm">
            &copy; 2026 SneakerDrop Infrastructure. Built for massive scale.
          </p>
          <div className="flex gap-6">
            <button className="text-zinc-400 hover:text-white transition-colors"><Globe className="w-5 h-5" /></button>
            <button className="text-zinc-400 hover:text-white transition-colors"><Server className="w-5 h-5" /></button>
            <button className="text-zinc-400 hover:text-white transition-colors"><Database className="w-5 h-5" /></button>
          </div>
        </div>
      </footer>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.2);
        }
      `}</style>
    </div>
  );
}
