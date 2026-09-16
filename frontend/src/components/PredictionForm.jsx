import React, { useState } from 'react';
import { Send, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react';
import { predictionService } from '../services/api';

export default function PredictionForm({ modelFilename, featureNames = [], taskType = 'classification' }) {
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleInputChange = (feature, value) => {
    setFormData((prev) => ({
      ...prev,
      [feature]: isNaN(Number(value)) || value === '' ? value : Number(value)
    }));
  };

  const handlePredict = async (e) => {
    e.preventDefault();
    if (!modelFilename) {
      setError('No trained model selected. Please run training first.');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await predictionService.predictSingle({
        model_filename: modelFilename,
        features: formData
      });
      setResult(res);
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'Inference error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="border border-slate-800 rounded-2xl bg-slate-900/40 p-6 space-y-6">
      <div>
        <h3 className="text-base font-semibold text-slate-100">Live Model Inference</h3>
        <p className="text-xs text-slate-400">
          Enter feature values to generate a real-time prediction using the champion pipeline.
        </p>
      </div>

      <form onSubmit={handlePredict} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {featureNames.map((feat) => (
            <div key={feat} className="space-y-1.5">
              <label className="text-xs font-medium text-slate-300 truncate block">
                {feat}
              </label>
              <input
                type="text"
                placeholder={`Value for ${feat}`}
                value={formData[feat] ?? ''}
                onChange={(e) => handleInputChange(feat, e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500"
              />
            </div>
          ))}
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={loading || !modelFilename}
            className={`flex items-center space-x-2 px-6 py-2.5 rounded-xl text-xs font-semibold transition ${
              loading || !modelFilename
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/20'
            }`}
          >
            {loading ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Running Inference...</span>
              </>
            ) : (
              <>
                <Send className="w-3.5 h-3.5" />
                <span>Predict Outcome</span>
              </>
            )}
          </button>
        </div>
      </form>

      {error && (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {result && (
        <div className="p-5 rounded-xl border border-emerald-500/30 bg-emerald-950/20 space-y-3">
          <div className="flex items-center space-x-2 text-emerald-400 text-xs font-semibold">
            <CheckCircle className="w-4 h-4" />
            <span>Prediction Result</span>
          </div>

          <div className="text-3xl font-bold font-mono text-white">
            {String(result.prediction)}
          </div>

          {result.probabilities && (
            <div className="pt-2 border-t border-emerald-500/20 space-y-1.5">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Class Probabilities
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {Object.entries(result.probabilities).map(([cls, prob]) => (
                  <div key={cls} className="p-2 rounded bg-slate-900/60 border border-slate-800 text-xs flex justify-between">
                    <span className="text-slate-300 truncate">{cls}</span>
                    <span className="font-mono font-semibold text-emerald-400">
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
