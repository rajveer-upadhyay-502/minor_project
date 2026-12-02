import React, { useState } from 'react';
import { Trophy, Download, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { modelService } from '../services/api';

export default function ModelRecommendation({ recommendation = {}, artifactFile = '' }) {
  const [downloading, setDownloading] = useState(false);

  if (!recommendation || !recommendation.best_model_name) return null;

  const handleDownload = async () => {
    if (!artifactFile || downloading) return;
    setDownloading(true);
    try {
      await modelService.downloadModel(artifactFile);
    } catch (err) {
      console.error('Download failed:', err);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="rounded-2xl border border-white bg-neutral-950 p-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
        <div className="space-y-2.5">
          <div className="inline-flex items-center space-x-2 px-2.5 py-1 rounded-md bg-white text-black">
            <Trophy className="w-3.5 h-3.5" />
            <span className="text-[11px] font-bold uppercase tracking-wider">
              #1 Champion Model (Best Overall)
            </span>
          </div>

          <h3 className="text-2xl font-extrabold text-white">
            {recommendation.best_model_name}
          </h3>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-2xl leading-relaxed">
            {recommendation.recommendation_reason}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {artifactFile && (
            <button
              type="button"
              onClick={handleDownload}
              disabled={downloading}
              className="flex items-center space-x-2 px-4 py-2.5 rounded-xl border border-neutral-700 bg-black hover:border-white text-white text-xs font-semibold transition disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              <span>{downloading ? 'Downloading...' : 'Download Model (.joblib)'}</span>
            </button>
          )}

          <Link
            to="/prediction"
            className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-white hover:bg-neutral-200 text-black text-xs font-bold transition"
          >
            <span>Next: Step 4 (Try Prediction)</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
