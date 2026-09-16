import React from 'react';
import { Rows3, Columns3, AlertTriangle, CopyCheck } from 'lucide-react';

export default function DatasetStats({ summary = {}, columns = [] }) {
  const cards = [
    {
      label: 'Total Samples (Rows)',
      value: summary.total_rows ?? 0,
      icon: Rows3,
      color: 'text-indigo-400',
      bg: 'bg-indigo-500/10'
    },
    {
      label: 'Features (Columns)',
      value: summary.total_columns ?? 0,
      icon: Columns3,
      color: 'text-cyan-400',
      bg: 'bg-cyan-500/10'
    },
    {
      label: 'Missing Values',
      value: `${summary.total_missing_cells ?? 0} (${summary.missing_ratio_pct ?? 0}%)`,
      icon: AlertTriangle,
      color: summary.total_missing_cells > 0 ? 'text-amber-400' : 'text-emerald-400',
      bg: summary.total_missing_cells > 0 ? 'bg-amber-500/10' : 'bg-emerald-500/10'
    },
    {
      label: 'Duplicate Records',
      value: summary.duplicate_rows ?? 0,
      icon: CopyCheck,
      color: 'text-purple-400',
      bg: 'bg-purple-500/10'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {cards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div key={idx} className="p-4 rounded-xl border border-slate-800 bg-slate-900/40 flex items-center space-x-4">
              <div className={`p-3 rounded-lg ${card.bg} ${card.color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-slate-400">{card.label}</div>
                <div className="text-lg font-bold text-slate-100">{card.value}</div>
              </div>
            </div>
          );
        })}
      </div>

      {columns.length > 0 && (
        <div className="border border-slate-800 rounded-2xl bg-slate-900/40 p-5">
          <h4 className="text-sm font-semibold text-slate-200 mb-3">Column Profile & Types</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {columns.map((col) => (
              <div key={col.name} className="p-3 rounded-xl border border-slate-800/80 bg-slate-950/40 flex flex-col justify-between space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-200 truncate">{col.name}</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-indigo-300">
                    {col.dtype}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span>Uniques: {col.unique_count}</span>
                  <span>Nulls: {col.null_count} ({col.null_percentage}%)</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
