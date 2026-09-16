import React from 'react';
import { Grid } from 'lucide-react';

export default function ConfusionMatrix({ matrix, classes = [] }) {
  if (!matrix || matrix.length === 0) return null;

  // Render a simple heatmap or table
  return (
    <div className="border border-slate-800 rounded-2xl bg-slate-900/40 p-6 space-y-4">
      <div className="flex items-center space-x-2 text-sm font-semibold text-slate-200">
        <Grid className="w-4 h-4 text-indigo-400" />
        <span>Confusion Matrix</span>
      </div>
      <div className="overflow-x-auto">
        <table className="text-xs text-slate-300">
          <thead>
            <tr>
              <th className="px-3 py-2 text-slate-500 font-medium">True \ Pred</th>
              {matrix[0].map((_, i) => (
                <th key={i} className="px-3 py-2 font-medium bg-slate-950/60 border-b border-slate-800">
                  {classes[i] || `Class ${i}`}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {matrix.map((row, i) => (
              <tr key={i}>
                <th className="px-3 py-2 font-medium bg-slate-950/60 border-r border-slate-800 text-left">
                  {classes[i] || `Class ${i}`}
                </th>
                {row.map((val, j) => {
                  const isDiagonal = i === j;
                  return (
                    <td 
                      key={j} 
                      className={`px-3 py-2 text-center border-b border-r border-slate-800/30 ${
                        isDiagonal ? 'bg-indigo-500/20 text-indigo-300 font-bold' : 'bg-slate-900/50'
                      }`}
                    >
                      {val}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
