import React from 'react';
import { BarChart2 } from 'lucide-react';

export default function FeatureImportance({ features = [] }) {
  if (!features || features.length === 0) return null;

  const maxImportance = Math.max(...features.map((f) => f.importance || 0), 0.001);

  return (
    <div className="border border-neutral-800 rounded-2xl bg-neutral-950 p-6 space-y-4">
      <div>
        <div className="flex items-center space-x-2 text-sm font-bold text-white">
          <BarChart2 className="w-4 h-4 text-white" />
          <span>Biggest Clues Used by AI (Feature Importance)</span>
        </div>
        <p className="text-xs text-neutral-400 mt-0.5">
          Longer white bars show which column details mattered most when making predictions.
        </p>
      </div>

      <div className="space-y-3">
        {features.map((item) => {
          const pct = Math.round(((item.importance || 0) / maxImportance) * 100);
          return (
            <div key={item.feature} className="space-y-1">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-neutral-200 truncate max-w-md">{item.feature}</span>
                <span className="text-white font-bold">{item.importance}</span>
              </div>
              <div className="w-full bg-black rounded-full h-2.5 overflow-hidden border border-neutral-800">
                <div
                  className="bg-white h-full rounded-full transition-all duration-500"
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
