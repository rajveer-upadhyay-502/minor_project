import React from 'react';
import { Award, CheckCircle2, XCircle, Clock } from 'lucide-react';

export default function ModelTable({ leaderboard = [], taskType = 'classification', bestModelName = '' }) {
  if (!leaderboard || leaderboard.length === 0) {
    return (
      <div className="p-8 border border-neutral-800 rounded-2xl bg-neutral-950 text-center text-neutral-400 text-sm">
        No model benchmark results yet. Run AutoML training to compare algorithms.
      </div>
    );
  }

  return (
    <div className="border border-neutral-800 rounded-2xl bg-neutral-950 overflow-hidden">
      <div className="px-5 py-4 border-b border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <div className="flex items-center space-x-2 text-sm font-bold text-white">
            <Award className="w-4 h-4 text-white" />
            <span>All Tested AI Models (Leaderboard)</span>
          </div>
          <p className="text-xs text-neutral-400 mt-0.5">
            Every algorithm trained on your data, side-by-side with training speed.
          </p>
        </div>
        <span className="text-xs font-mono text-neutral-300">{leaderboard.length} models tested</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs text-neutral-200">
          <thead className="bg-black text-neutral-400 uppercase tracking-wider font-semibold border-b border-neutral-800">
            <tr>
              <th className="px-4 py-3">Rank</th>
              <th className="px-4 py-3">Model Name (Algorithm)</th>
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
              <th className="px-4 py-3">Time</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-900 font-mono">
            {leaderboard.map((item, idx) => {
              const isBest = item.model_name === bestModelName;
              return (
                <tr
                  key={item.model_name}
                  className={`transition ${
                    isBest ? 'bg-neutral-900 font-semibold border-l-2 border-l-white' : 'hover:bg-neutral-900/40'
                  }`}
                >
                  <td className="px-4 py-3">
                    {isBest ? (
                      <span className="inline-flex items-center space-x-1 text-white font-bold">
                        <Award className="w-4 h-4" />
                        <span>#1</span>
                      </span>
                    ) : (
                      <span className="text-neutral-500">#{idx + 1}</span>
                    )}
                  </td>
                  <td className="px-4 py-3 font-sans font-medium text-white">
                    <div className="flex items-center space-x-2">
                      <span>{item.model_name}</span>
                      {isBest && (
                        <span className="text-[10px] px-2 py-0.5 rounded bg-white text-black font-bold uppercase">
                          Winner
                        </span>
                      )}
                    </div>
                  </td>

                  {taskType === 'classification' ? (
                    <>
                      <td className="px-4 py-3 text-white font-semibold">
                        {item.metrics?.accuracy !== undefined ? (item.metrics.accuracy * 100).toFixed(2) + '%' : '-'}
                      </td>
                      <td className="px-4 py-3">{item.metrics?.f1_score ?? '-'}</td>
                      <td className="px-4 py-3">{item.metrics?.precision ?? '-'}</td>
                      <td className="px-4 py-3">{item.metrics?.recall ?? '-'}</td>
                    </>
                  ) : (
                    <>
                      <td className="px-4 py-3 text-white font-semibold">{item.metrics?.r2_score ?? '-'}</td>
                      <td className="px-4 py-3">{item.metrics?.rmse ?? '-'}</td>
                      <td className="px-4 py-3">{item.metrics?.mae ?? '-'}</td>
                    </>
                  )}

                  <td className="px-4 py-3 text-neutral-300">
                    <span className="inline-flex items-center space-x-1">
                      <Clock className="w-3 h-3 text-neutral-500" />
                      <span>{item.training_time_sec}s</span>
                    </span>
                  </td>

                  <td className="px-4 py-3">
                    {item.status === 'Success' ? (
                      <span className="inline-flex items-center space-x-1 text-white text-[11px]">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Pass</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center space-x-1 text-neutral-400 text-[11px]">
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
