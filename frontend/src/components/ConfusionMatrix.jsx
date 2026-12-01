import React from 'react';
import { Grid } from 'lucide-react';

export default function ConfusionMatrix({ matrix, classes = [] }) {
  if (!matrix || matrix.length === 0) return null;

  if (matrix.length > 20) {
    return (
      <div className="border border-neutral-800 rounded-2xl bg-neutral-950 p-6 space-y-2">
        <div className="flex items-center space-x-2 text-sm font-bold text-white">
          <Grid className="w-4 h-4 text-white" />
          <span>Score Grid (Confusion Matrix)</span>
        </div>
        <p className="text-xs text-neutral-400">
          Grid hidden because there are {matrix.length} different groups (too wide to show clearly). Check Accuracy and F1 Score above instead.
        </p>
      </div>
    );
  }

  return (
    <div className="border border-neutral-800 rounded-2xl bg-neutral-950 p-6 space-y-4">
      <div>
        <div className="flex items-center space-x-2 text-sm font-bold text-white">
          <Grid className="w-4 h-4 text-white" />
          <span>Score Grid (Confusion Matrix)</span>
        </div>
        <p className="text-xs text-neutral-400 mt-0.5">
          White diagonal boxes show <strong className="text-white">correct guesses</strong>. Dark boxes show where the model confused one class with another.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="text-xs text-neutral-200 border-collapse">
          <thead>
            <tr>
              <th className="px-3 py-2 text-neutral-400 font-semibold border border-neutral-800 bg-black">
                Actual \ Predicted
              </th>
              {matrix[0].map((_, i) => (
                <th key={i} className="px-4 py-2 font-semibold bg-black border border-neutral-800 text-white">
                  {classes[i] || `Group ${i}`}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {matrix.map((row, i) => (
              <tr key={i}>
                <th className="px-4 py-2 font-semibold bg-black border border-neutral-800 text-left text-white">
                  {classes[i] || `Group ${i}`}
                </th>
                {row.map((val, j) => {
                  const isDiagonal = i === j;
                  return (
                    <td
                      key={j}
                      className={`px-4 py-2 text-center font-mono border border-neutral-800 ${
                        isDiagonal
                          ? 'bg-white text-black font-bold'
                          : 'bg-neutral-950 text-neutral-300'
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
