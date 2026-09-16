import React from 'react';
import { BarChart2 } from 'lucide-react';

export default function FeatureImportance({ features = [] }) {
  if (!features || features.length === 0) return null;

  const maxImportance = Math.max(...features.map((f) => f.importance || 0), 0.001);

  return (
    <div className="border border-slate-800 rounded-2xl bg-slate-900/40 p-6 space-y-4">
      <div className="flex items-center space-x-2 text-sm font-semibold text-slate-200">
        <BarChart2 className="w-4 h-4 text-indigo-400" />
        <span>Feature Importance Breakdown</span>
      </div>

      <div className="space-y-3">
        {features.map((item) => {
          const pct = Math.round(((item.importance || 0) / maxImportance) * 100);
          return (
            <div key={item.feature} className="space-y-1">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-300 truncate max-w-xs">{item.feature}</span>
                <span className="text-indigo-400 font-semibold">{item.importance}</span>
              </div>
              <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-800">
                <div
                  className="bg-gradient-to-r from-indigo-600 to-cyan-400 h-full rounded-full transition-all duration-500"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
