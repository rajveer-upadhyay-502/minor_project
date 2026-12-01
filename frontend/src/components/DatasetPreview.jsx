import React from 'react';
import { Eye } from 'lucide-react';

export default function DatasetPreview({ data = [] }) {
  if (!data || data.length === 0) {
    return (
      <div className="p-8 border border-neutral-800 rounded-2xl bg-neutral-950 text-center text-neutral-400 text-sm">
        No preview rows available.
      </div>
    );
  }

  const columns = Object.keys(data[0] || {});

  return (
    <div className="border border-neutral-800 rounded-2xl bg-neutral-950 overflow-hidden">
      <div className="px-5 py-4 border-b border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center space-x-2 text-sm font-bold text-white">
          <Eye className="w-4 h-4 text-white" />
          <span>Sample Table Preview (First 10 Rows)</span>
        </div>
        <span className="text-xs text-neutral-400">{columns.length} columns shown</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs text-neutral-200">
          <thead className="bg-black text-neutral-400 uppercase tracking-wider font-semibold border-b border-neutral-800">
            <tr>
              <th className="px-4 py-3 text-neutral-500 font-mono">#</th>
              {columns.map((col) => (
                <th key={col} className="px-4 py-3 whitespace-nowrap">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-900 font-mono">
            {data.map((row, idx) => (
              <tr key={idx} className="hover:bg-neutral-900/60 transition">
                <td className="px-4 py-2.5 text-neutral-500">{idx + 1}</td>
                {columns.map((col) => (
                  <td key={col} className="px-4 py-2.5 whitespace-nowrap">
                    {row[col] !== null && row[col] !== undefined && row[col] !== '' ? String(row[col]) : (
                      <span className="text-neutral-600 italic">blank</span>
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
