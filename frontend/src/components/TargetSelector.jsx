import React from 'react';
import { Target, Sliders, Zap } from 'lucide-react';

export default function TargetSelector({
  columns = [],
  selectedTarget,
  setSelectedTarget,
  taskType,
  setTaskType,
  testSize,
  setTestSize,
  onStartTraining,
  isTraining
}) {
  const selectedColumnStats = columns.find((c) => c.name === selectedTarget);
  const isNumericClassification = selectedColumnStats && selectedColumnStats.suggested_task === 'classification' && !['object', 'category', 'bool'].includes(selectedColumnStats.dtype);

  return (
    <div className="border border-slate-800 rounded-2xl bg-slate-900/40 p-6 space-y-6">
      <div className="flex items-center space-x-3">
        <div className="p-2 rounded-xl bg-indigo-600/10 border border-indigo-500/20 text-indigo-400">
          <Target className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-base font-semibold text-slate-100">AutoML Configuration</h3>
          <p className="text-xs text-slate-400">Select target label, task type, and validation partition.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Target Column Select */}
        <div className="space-y-2">
          <label className="text-xs font-medium text-slate-300">Target Column (Label to Predict)</label>
          <select
            value={selectedTarget}
            onChange={(e) => {
              const val = e.target.value;
              setSelectedTarget(val);
              const found = columns.find((c) => c.name === val);
              if (found && found.suggested_task) {
                setTaskType(found.suggested_task);
              }
            }}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-indigo-500"
          >
            <option value="">-- Choose Target Column --</option>
            {columns.map((col) => (
              <option key={col.name} value={col.name}>
                {col.name} ({col.dtype})
              </option>
            ))}
          </select>
        </div>

        {/* Task Type */}
        <div className="space-y-2">
          <label className="text-xs font-medium text-slate-300">Machine Learning Task</label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setTaskType('classification')}
              className={`py-2 px-3 rounded-xl text-xs font-semibold border transition ${
                taskType === 'classification'
                  ? 'bg-indigo-600/20 border-indigo-500 text-indigo-300'
                  : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'
              }`}
            >
              Classification
            </button>
            <button
              type="button"
              onClick={() => setTaskType('regression')}
              className={`py-2 px-3 rounded-xl text-xs font-semibold border transition ${
                taskType === 'regression'
                  ? 'bg-indigo-600/20 border-indigo-500 text-indigo-300'
                  : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'
              }`}
            >
              Regression
            </button>
          </div>
        </div>

        {/* Test Split Slider */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-medium text-slate-300">
            <span>Validation Split</span>
            <span className="font-mono text-indigo-400">{Math.round(testSize * 100)}%</span>
          </div>
          <input
            type="range"
            min="0.1"
            max="0.4"
            step="0.05"
            value={testSize}
            onChange={(e) => setTestSize(parseFloat(e.target.value))}
            className="w-full accent-indigo-500 h-2 bg-slate-800 rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-500">
            <span>10% (More training data)</span>
            <span>40% (More test data)</span>
          </div>
        </div>
      </div>

      {isNumericClassification && (
        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs">
          <strong>Note:</strong> Target "{selectedTarget}" is numeric but has very few unique values ({selectedColumnStats.unique_count}). 
          It has been auto-detected as a Classification task. Please override to Regression above if this is a continuous target.
        </div>
      )}

      {selectedColumnStats && (
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-400 space-y-1">
          <h4 className="font-semibold text-slate-300 mb-2">Dataset Summary</h4>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            <div><span className="text-slate-500">Features:</span> {columns.length - 1}</div>
            <div><span className="text-slate-500">Target:</span> {selectedTarget}</div>
            <div><span className="text-slate-500">Target Type:</span> {['object', 'category'].includes(selectedColumnStats.dtype) ? 'Categorical' : 'Numeric'}</div>
            <div><span className="text-slate-500">Detected Task:</span> {taskType}</div>
          </div>
        </div>
      )}

      <div className="pt-2 flex justify-end">
        <button
          onClick={onStartTraining}
          disabled={!selectedTarget || isTraining}
          className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium text-sm transition shadow-lg ${
            !selectedTarget || isTraining
              ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white shadow-indigo-500/20'
          }`}
        >
          <Zap className="w-4 h-4" />
          <span>{isTraining ? 'Training Models...' : 'Launch AutoML Engine'}</span>
        </button>
      </div>
    </div>
  );
}
