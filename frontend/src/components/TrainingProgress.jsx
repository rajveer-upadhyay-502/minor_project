import React from 'react';
import { Loader2, CheckCircle, Cpu } from 'lucide-react';

export default function TrainingProgress({ isTraining, stepMessage = "Training candidate models..." }) {
  if (!isTraining) return null;

  return (
    <div className="p-6 border border-indigo-500/30 rounded-2xl bg-indigo-950/20 backdrop-blur-md space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Loader2 className="w-5 h-5 text-indigo-400 animate-spin" />
          <span className="text-sm font-semibold text-indigo-200">{stepMessage}</span>
        </div>
        <span className="text-xs px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 font-mono">
          AutoML Pipeline Active
        </span>
      </div>

      <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden">
        <div className="bg-gradient-to-r from-indigo-500 via-cyan-400 to-indigo-500 h-full rounded-full animate-pulse w-3/4" />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-[11px] text-slate-400">
        <div className="flex items-center space-x-1.5">
          <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
          <span>Data Ingestion</span>
        </div>
        <div className="flex items-center space-x-1.5">
          <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
          <span>Preprocessing</span>
        </div>
        <div className="flex items-center space-x-1.5 text-indigo-300 font-medium">
          <Cpu className="w-3.5 h-3.5 text-indigo-400 animate-spin" />
          <span>Benchmarking</span>
        </div>
        <div className="flex items-center space-x-1.5 text-slate-500">
          <div className="w-3 h-3 rounded-full border border-slate-700" />
          <span>Champion Selection</span>
        </div>
      </div>
    </div>
  );
}
