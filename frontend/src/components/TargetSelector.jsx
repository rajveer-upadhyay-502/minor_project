import React from 'react';
import { Target, Zap } from 'lucide-react';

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
  const isNumericClassification =
    selectedColumnStats &&
    selectedColumnStats.suggested_task === 'classification' &&
    !['object', 'category', 'bool', 'str'].includes(selectedColumnStats.dtype);
  const tooFewUnique = selectedColumnStats && selectedColumnStats.unique_count < 2;
  const highCardinality =
    selectedColumnStats && taskType === 'classification' && selectedColumnStats.unique_count > 30;

  return (
    <div className="border border-neutral-800 rounded-2xl bg-neutral-950 p-6 space-y-6">
      <div className="flex items-center space-x-3">
        <div className="p-2.5 rounded-xl bg-black border border-neutral-800 text-white">
          <Target className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-base font-bold text-white">Training Setup (AutoML Configuration)</h3>
          <p className="text-xs text-neutral-400">
            Tell ModelForge which column to predict and how much data to save for the practice test.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Target Column Select */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-white block">
            1. Answer Column (Target Variable)
          </label>
          <p className="text-[11px] text-neutral-400">
            Pick the column you want the AI to guess.
          </p>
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
            className="w-full bg-black border border-neutral-700 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-white"
          >
            <option value="">-- Choose a Column --</option>
            {columns.map((col) => (
              <option key={col.name} value={col.name}>
                {col.name} ({col.unique_count} values &bull; {col.dtype})
              </option>
            ))}
          </select>
        </div>

        {/* Task Type */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-white block">
            2. Type of Question (ML Task)
          </label>
          <p className="text-[11px] text-neutral-400">
            Are we picking a group or guessing a number?
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setTaskType('classification')}
              className={`py-2.5 px-3 rounded-xl text-left border transition ${
                taskType === 'classification'
                  ? 'bg-white border-white text-black'
                  : 'bg-black border-neutral-800 text-neutral-300 hover:border-neutral-500'
              }`}
            >
              <div className="text-xs font-bold">Classification</div>
              <div className={`text-[10px] ${taskType === 'classification' ? 'text-neutral-700' : 'text-neutral-500'}`}>
                Sort into groups
              </div>
            </button>
            <button
              type="button"
              onClick={() => setTaskType('regression')}
              className={`py-2.5 px-3 rounded-xl text-left border transition ${
                taskType === 'regression'
                  ? 'bg-white border-white text-black'
                  : 'bg-black border-neutral-800 text-neutral-300 hover:border-neutral-500'
              }`}
            >
              <div className="text-xs font-bold">Regression</div>
              <div className={`text-[10px] ${taskType === 'regression' ? 'text-neutral-700' : 'text-neutral-500'}`}>
                Guess a number
              </div>
            </button>
          </div>
        </div>

        {/* Test Split Slider */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-semibold text-white">
            <span>3. Practice Test Size (Validation Split)</span>
            <span className="font-mono">{Math.round(testSize * 100)}%</span>
          </div>
          <p className="text-[11px] text-neutral-400">
            Rows hidden from study so we can grade the AI fairly.
          </p>
          <input
            type="range"
            min="0.1"
            max="0.4"
            step="0.05"
            value={testSize}
            onChange={(e) => setTestSize(parseFloat(e.target.value))}
            className="w-full accent-white h-2 bg-neutral-800 rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-neutral-500">
            <span>10% (More study data)</span>
            <span>40% (Bigger quiz)</span>
          </div>
        </div>
      </div>

      {tooFewUnique && (
        <div className="p-4 rounded-xl bg-black border border-white text-white text-xs leading-relaxed">
          <strong>Cannot train on "{selectedTarget}":</strong> This column only has {selectedColumnStats.unique_count} unique value. An AI needs at least <strong>2 different answers</strong> to learn patterns. Please choose another column.
        </div>
      )}

      {highCardinality && !tooFewUnique && (
        <div className="p-4 rounded-xl bg-black border border-neutral-700 text-neutral-200 text-xs leading-relaxed">
          <strong>Helpful Tip:</strong> "{selectedTarget}" has <strong>{selectedColumnStats.unique_count}</strong> different groups (looks like an ID or code column). ModelForge will use fast mode so it finishes quickly, though columns with fewer groups usually give clearer results.
        </div>
      )}

      {isNumericClassification && !tooFewUnique && (
        <div className="p-4 rounded-xl bg-black border border-neutral-700 text-neutral-200 text-xs leading-relaxed">
          <strong>Helpful Tip:</strong> "{selectedTarget}" is a number column, but it only has {selectedColumnStats.unique_count} distinct values, so ModelForge set it to <strong>Classification</strong> (picking categories). Switch to <strong>Regression</strong> above if you want continuous number predictions.
        </div>
      )}

      {selectedColumnStats && (
        <div className="p-4 rounded-xl bg-black border border-neutral-800 text-xs text-neutral-300 space-y-2">
          <h4 className="font-bold text-white">Quick Check Before Training</h4>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            <div>
              <span className="text-neutral-500 block text-[11px]">Clue Columns (Features)</span>
              <span className="font-mono font-semibold text-white">{columns.length - 1}</span>
            </div>
            <div>
              <span className="text-neutral-500 block text-[11px]">Answer Column (Target)</span>
              <span className="font-mono font-semibold text-white">{selectedTarget}</span>
            </div>
            <div>
              <span className="text-neutral-500 block text-[11px]">Data Kind</span>
              <span className="font-semibold text-white">
                {['object', 'category', 'str'].includes(selectedColumnStats.dtype) ? 'Text / Labels' : 'Numeric'}
              </span>
            </div>
            <div>
              <span className="text-neutral-500 block text-[11px]">Selected Task</span>
              <span className="font-semibold text-white capitalize">{taskType}</span>
            </div>
          </div>
        </div>
      )}

      <div className="pt-2 flex justify-end">
        <button
          onClick={onStartTraining}
          disabled={!selectedTarget || isTraining || tooFewUnique}
          className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-bold text-sm transition ${
            !selectedTarget || isTraining || tooFewUnique
              ? 'bg-neutral-900 text-neutral-600 border border-neutral-800 cursor-not-allowed'
              : 'bg-white hover:bg-neutral-200 text-black'
          }`}
        >
          <Zap className="w-4 h-4" />
          <span>{isTraining ? 'Training Models...' : 'Start AutoML Training'}</span>
        </button>
      </div>
    </div>
  );
}
