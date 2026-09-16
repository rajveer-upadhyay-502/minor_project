import React from 'react';
import { Sparkles, Trophy, Download, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { modelService } from '../services/api';

export default function ModelRecommendation({ recommendation = {}, artifactFile = '' }) {
  if (!recommendation || !recommendation.best_model_name) return null;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-indigo-500/40 bg-gradient-to-r from-indigo-950/40 via-purple-950/20 to-slate-900/60 p-6 backdrop-blur-md">
      <div className="absolute top-0 right-0 -mt-8 -mr-8 w-48 h-48 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <div className="p-1.5 rounded-lg bg-amber-400/10 text-amber-400 border border-amber-400/20">
              <Trophy className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
              Automated Champion Selection
            </span>
          </div>

          <h3 className="text-xl font-bold text-white flex items-center space-x-2">
            <span>{recommendation.best_model_name}</span>
            <Sparkles className="w-5 h-5 text-indigo-400" />
          </h3>

          <p className="text-xs text-slate-300 max-w-xl">
            {recommendation.recommendation_reason}
          </p>
        </div>

        <div className="flex items-center space-x-3 shrink-0">
          {artifactFile && (
            <a
              href={modelService.downloadUrl(artifactFile)}
              download
              className="flex items-center space-x-2 px-4 py-2.5 rounded-xl border border-slate-700 bg-slate-800/80 hover:bg-slate-700 text-slate-200 text-xs font-medium transition"
            >
              <Download className="w-4 h-4" />
              <span>Export Artifact (.joblib)</span>
            </a>
          )}

          <Link
            to="/prediction"
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium transition shadow-lg shadow-indigo-500/20"
          >
            <span>Test Inference</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
