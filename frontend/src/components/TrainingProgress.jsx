import React from 'react';
import { Loader2, CheckCircle, Cpu } from 'lucide-react';

export default function TrainingProgress({ isTraining, stepMessage = 'Testing multiple AI models on your data...' }) {
  if (!isTraining) return null;

  return (
    <div className="p-6 border border-white rounded-2xl bg-neutral-950 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center space-x-3">
          <Loader2 className="w-5 h-5 text-white animate-spin" />
          <span className="text-sm font-bold text-white">{stepMessage}</span>
        </div>
        <span className="text-xs px-2.5 py-1 rounded-full bg-white text-black font-mono font-semibold self-start">
          AutoML Running
        </span>
      </div>

      <div className="w-full bg-black rounded-full h-2 overflow-hidden border border-neutral-800">
        <div className="bg-white h-full rounded-full animate-pulse w-3/4" />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-[11px] text-neutral-300">
        <div className="flex items-center space-x-1.5">
          <CheckCircle className="w-3.5 h-3.5 text-white" />
          <span>1. Reading Data</span>
        </div>
        <div className="flex items-center space-x-1.5">
          <CheckCircle className="w-3.5 h-3.5 text-white" />
          <span>2. Filling Blanks</span>
        </div>
        <div className="flex items-center space-x-1.5 text-white font-semibold">
          <Cpu className="w-3.5 h-3.5 text-white animate-spin" />
          <span>3. Benchmarking Models</span>
        </div>
        <div className="flex items-center space-x-1.5 text-neutral-500">
          <div className="w-3 h-3 rounded-full border border-neutral-700" />
          <span>4. Picking Winner</span>
        </div>
      </div>
    </div>
  );
}
