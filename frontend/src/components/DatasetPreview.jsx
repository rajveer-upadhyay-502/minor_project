import React from 'react';
import { Table, Eye } from 'lucide-react';

export default function DatasetPreview({ data = [] }) {
  if (!data || data.length === 0) {
    return (
      <div className="p-8 border border-slate-800 rounded-2xl bg-slate-900/30 text-center text-slate-500 text-sm">
        No preview rows available.
      </div>
    );
  }

  const columns = Object.keys(data[0] || {});

  return (
    <div className="border border-slate-800 rounded-2xl bg-slate-900/40 overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center space-x-2 text-sm font-semibold text-slate-200">
          <Eye className="w-4 h-4 text-indigo-400" />
          <span>Dataset Head Preview (First 10 Rows)</span>
        </div>
        <span className="text-xs text-slate-400">{columns.length} columns displayed</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs text-slate-300">
          <thead className="bg-slate-950/60 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-800">
            <tr>
              <th className="px-4 py-3 text-slate-500 font-mono">#</th>
              {columns.map((col) => (
                <th key={col} className="px-4 py-3 whitespace-nowrap">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 font-mono">
            {data.map((row, idx) => (
              <tr key={idx} className="hover:bg-slate-800/30 transition">
                <td className="px-4 py-2.5 text-slate-500">{idx + 1}</td>
                {columns.map((col) => (
                  <td key={col} className="px-4 py-2.5 whitespace-nowrap">
                    {row[col] !== null && row[col] !== undefined ? String(row[col]) : (
                      <span className="text-slate-600 italic">null</span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
