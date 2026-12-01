import React from 'react';
import { Rows3, Columns3, AlertTriangle, CopyCheck } from 'lucide-react';

function friendlyType(dtype) {
  if (!dtype) return 'Unknown';
  const lower = dtype.toLowerCase();
  if (lower.includes('int') || lower.includes('float')) return 'Numbers';
  if (lower.includes('bool')) return 'True / False';
  return 'Text / Labels';
}

export default function DatasetStats({ summary = {}, columns = [] }) {
  const cards = [
    {
      label: 'Total Items (Rows)',
      sub: 'Number of samples / records',
      value: summary.total_rows ?? 0,
      icon: Rows3,
    },
    {
      label: 'Columns (Features)',
      sub: 'Pieces of info per row',
      value: summary.total_columns ?? 0,
      icon: Columns3,
    },
    {
      label: 'Blank Cells (Missing)',
      sub: 'Auto-filled before training',
      value: `${summary.total_missing_cells ?? 0} (${summary.missing_ratio_pct ?? 0}%)`,
      icon: AlertTriangle,
    },
    {
      label: 'Repeated Rows (Duplicates)',
      sub: 'Exact matching rows',
      value: summary.duplicate_rows ?? 0,
      icon: CopyCheck,
    }
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div key={idx} className="p-4 rounded-xl border border-neutral-800 bg-neutral-950 flex items-start space-x-3.5">
              <div className="p-2.5 rounded-lg bg-black border border-neutral-800 text-white shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-semibold text-neutral-300">{card.label}</div>
                <div className="text-lg font-bold text-white font-mono mt-0.5">{card.value}</div>
                <div className="text-[11px] text-neutral-500 mt-0.5">{card.sub}</div>
              </div>
            </div>
          );
        })}
      </div>

      {columns.length > 0 && (
        <div className="border border-neutral-800 rounded-2xl bg-neutral-950 p-5 space-y-3">
          <div>
            <h4 className="text-sm font-bold text-white">Column Summary (What Is Inside Each Column)</h4>
            <p className="text-xs text-neutral-400">
              Shows whether each column holds Numbers or Text, how many different values it has, and any blank cells.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {columns.map((col) => (
              <div key={col.name} className="p-3.5 rounded-xl border border-neutral-800 bg-black flex flex-col justify-between space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-white truncate">{col.name}</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded border border-neutral-700 bg-neutral-950 text-neutral-200 shrink-0">
                    {friendlyType(col.dtype)} ({col.dtype})
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-neutral-400">
                  <span>Different values: <strong className="text-neutral-200">{col.unique_count}</strong></span>
                  <span>Blanks: <strong className="text-neutral-200">{col.null_count}</strong> ({col.null_percentage}%)</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
