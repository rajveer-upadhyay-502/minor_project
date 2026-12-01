import React, { useState, useEffect } from 'react';
import { Send, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react';
import { predictionService } from '../services/api';

export default function PredictionForm({
  modelFilename,
  featureNames = [],
  featureOptions = {},
  taskType = 'classification',
  targetColumn = ''
}) {
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    setFormData({});
    setResult(null);
    setError(null);
  }, [modelFilename]);

  const handleInputChange = (feature, value) => {
    setFormData((prev) => ({
      ...prev,
      [feature]: value === '' ? '' : isNaN(Number(value)) ? value : Number(value)
    }));
  };

  const handlePredict = async (e) => {
    e.preventDefault();
    if (!modelFilename) {
      setError('No trained model selected. Please run Step 2 first.');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    const cleanedFeatures = {};
    Object.entries(formData).forEach(([k, v]) => {
      if (v !== '' && v !== null && v !== undefined) {
        cleanedFeatures[k] = v;
      }
    });

    try {
      const res = await predictionService.predictSingle({
        model_filename: modelFilename,
        features: cleanedFeatures
      });
      setResult(res);
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'Prediction failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="border border-neutral-800 rounded-2xl bg-neutral-950 p-6 space-y-6">
      <div>
        <h3 className="text-base font-bold text-white">
          Enter Clues {targetColumn ? `to Predict "${targetColumn}"` : ''}
        </h3>
        <p className="text-xs text-neutral-400 mt-0.5">
          Pick from known choices or type a value. Leave any unknown box blank and the AI will auto-fill it.
        </p>
      </div>

      <form onSubmit={handlePredict} className="space-y-5">
        {featureNames.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {featureNames.map((feat) => {
              const opts = featureOptions[feat];
              const useDropdown = Array.isArray(opts) && opts.length > 0 && opts.length <= 30;
              return (
                <div key={feat} className="space-y-1.5">
                  <label className="text-xs font-semibold text-neutral-200 truncate block">
                    {feat}
                  </label>
                  {useDropdown ? (
                    <select
                      value={formData[feat] ?? ''}
                      onChange={(e) => setFormData((prev) => ({ ...prev, [feat]: e.target.value }))}
                      className="w-full bg-black border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-white"
                    >
                      <option value="">-- Optional (Auto) --</option>
                      {opts.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type="text"
                      list={Array.isArray(opts) && opts.length > 0 ? `list-${feat}` : undefined}
                      placeholder="Optional value..."
                      value={formData[feat] ?? ''}
                      onChange={(e) => handleInputChange(feat, e.target.value)}
                      className="w-full bg-black border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-white"
                    />
                  )}
                  {Array.isArray(opts) && opts.length > 30 && (
                    <datalist id={`list-${feat}`}>
                      {opts.slice(0, 50).map((opt) => (
                        <option key={opt} value={opt} />
                      ))}
                    </datalist>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="p-4 rounded-xl border border-neutral-800 bg-black text-xs text-neutral-400">
            No input column list found for this saved model. Click Predict below to test with default imputed values.
          </div>
        )}

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={loading || !modelFilename}
            className={`flex items-center space-x-2 px-6 py-2.5 rounded-xl text-xs font-bold transition ${
              loading || !modelFilename
                ? 'bg-neutral-900 text-neutral-600 border border-neutral-800 cursor-not-allowed'
                : 'bg-white hover:bg-neutral-200 text-black'
            }`}
          >
            {loading ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Thinking...</span>
              </>
            ) : (
              <>
                <Send className="w-3.5 h-3.5" />
                <span>Predict Answer</span>
              </>
            )}
          </button>
        </div>
      </form>

      {error && (
        <div className="p-4 rounded-xl bg-black border border-white text-white text-xs flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {result && (
        <div className="p-5 rounded-xl border border-white bg-black space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-white text-xs font-bold uppercase tracking-wider">
              <CheckCircle className="w-4 h-4" />
              <span>AI Predicted Answer ({taskType})</span>
            </div>
            {targetColumn && (
              <span className="text-[11px] font-mono text-neutral-400">
                Target: {targetColumn}
              </span>
            )}
          </div>

          <div className="text-3xl font-extrabold font-mono text-white">
            {String(result.prediction)}
          </div>

          {result.probabilities && (
            <div className="pt-3 border-t border-neutral-800 space-y-2">
              <span className="text-[11px] font-bold text-neutral-300 uppercase tracking-wider block">
                Top Confidence Choices (Class Probabilities)
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {Object.entries(result.probabilities)
                  .sort(([, a], [, b]) => b - a)
                  .slice(0, 6)
                  .map(([cls, prob]) => (
                    <div key={cls} className="p-2.5 rounded-lg bg-neutral-950 border border-neutral-800 text-xs flex justify-between items-center gap-2">
                      <span className="text-neutral-200 truncate font-medium">{cls}</span>
                      <span className="font-mono font-bold text-white shrink-0">
                        {(prob * 100).toFixed(1)}%
                      </span>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
