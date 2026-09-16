import React from 'react';
import { Award, CheckCircle2, XCircle, Clock } from 'lucide-react';

export default function ModelTable({ leaderboard = [], taskType = 'classification', bestModelName = '' }) {
  if (!leaderboard || leaderboard.length === 0) {
    return (
      <div className="p-8 border border-slate-800 rounded-2xl bg-slate-900/30 text-center text-slate-500 text-sm">
        No model benchmark results yet. Run AutoML training to evaluate algorithms.
      </div>
    );
  }

  return (
    <div className="border border-slate-800 rounded-2xl bg-slate-900/40 overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center space-x-2 text-sm font-semibold text-slate-200">
          <Award className="w-4 h-4 text-amber-400" />
          <span>Model Leaderboard & Benchmark</span>
        </div>
        <span className="text-xs text-slate-400">{leaderboard.length} models tested</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs text-slate-300">
          <thead className="bg-slate-950/60 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-800">
            <tr>
              <th className="px-4 py-3">Rank</th>
              <th className="px-4 py-3">Algorithm</th>
              {taskType === 'classification' ? (
                <>
                  <th className="px-4 py-3">Accuracy</th>
                  <th className="px-4 py-3">F1 Score</th>
                  <th className="px-4 py-3">Precision</th>
                  <th className="px-4 py-3">Recall</th>
                </>
              ) : (
                <>
                  <th className="px-4 py-3">R² Score</th>
                  <th className="px-4 py-3">RMSE</th>
                  <th className="px-4 py-3">MAE</th>
                </>
              )}
              <th className="px-4 py-3">Latency</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 font-mono">
            {leaderboard.map((item, idx) => {
              const isBest = item.model_name === bestModelName;
              return (
                <tr
                  key={item.model_name}
                  className={`transition ${
                    isBest ? 'bg-indigo-950/30 font-semibold' : 'hover:bg-slate-800/30'
                  }`}
                >
                  <td className="px-4 py-3">
                    {isBest ? (
                      <span className="flex items-center space-x-1 text-amber-400 font-bold">
                        <Award className="w-4 h-4" />
                        <span>#1</span>
                      </span>
                    ) : (
                      <span className="text-slate-500">#{idx + 1}</span>
                    )}
                  </td>
                  <td className="px-4 py-3 font-sans font-medium text-slate-200 flex items-center space-x-2">
                    <span>{item.model_name}</span>
                    {isBest && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                        Champion
                      </span>
                    )}
                  </td>

                  {taskType === 'classification' ? (
                    <>
                      <td className="px-4 py-3 text-emerald-400">
                        {item.metrics?.accuracy !== undefined ? (item.metrics.accuracy * 100).toFixed(2) + '%' : '-'}
                      </td>
                      <td className="px-4 py-3">{item.metrics?.f1_score ?? '-'}</td>
                      <td className="px-4 py-3">{item.metrics?.precision ?? '-'}</td>
                      <td className="px-4 py-3">{item.metrics?.recall ?? '-'}</td>
                    </>
                  ) : (
                    <>
                      <td className="px-4 py-3 text-emerald-400">{item.metrics?.r2_score ?? '-'}</td>
                      <td className="px-4 py-3">{item.metrics?.rmse ?? '-'}</td>
                      <td className="px-4 py-3">{item.metrics?.mae ?? '-'}</td>
                    </>
                  )}

                  <td className="px-4 py-3 text-slate-400 flex items-center space-x-1">
                    <Clock className="w-3 h-3" />
                    <span>{item.training_time_sec}s</span>
                  </td>

                  <td className="px-4 py-3">
                    {item.status === 'Success' ? (
                      <span className="flex items-center space-x-1 text-emerald-400 text-[11px]">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Pass</span>
                      </span>
                    ) : (
                      <span className="flex items-center space-x-1 text-rose-400 text-[11px]">
                        <XCircle className="w-3.5 h-3.5" />
                        <span>Failed</span>
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
