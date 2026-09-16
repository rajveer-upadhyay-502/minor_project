import React from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, ArrowRight, RefreshCw } from 'lucide-react';
import ModelRecommendation from '../components/ModelRecommendation';
import MetricsCard from '../components/MetricsCard';
import ModelTable from '../components/ModelTable';
import FeatureImportance from '../components/FeatureImportance';
import ConfusionMatrix from '../components/ConfusionMatrix';

export default function Results({ trainingState }) {
  if (!trainingState || !trainingState.leaderboard) {
    return (
      <div className="p-12 border border-slate-800 rounded-3xl bg-slate-900/40 text-center space-y-4">
        <BarChart3 className="w-10 h-10 text-slate-600 mx-auto" />
        <h3 className="text-base font-semibold text-slate-200">No Benchmark Results Available</h3>
        <p className="text-xs text-slate-400 max-w-sm mx-auto">
          Execute an AutoML training run first to compare machine learning algorithms and review performance metrics.
        </p>
        <Link
          to="/training"
          className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition shadow-lg shadow-indigo-500/20"
        >
          <span>Start Training Run</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  const {
    leaderboard = [],
    recommendation = {},
    task_type = 'classification',
    feature_importance = [],
    artifact_file = ''
  } = trainingState;

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-white tracking-tight flex items-center space-x-2">
          <BarChart3 className="w-6 h-6 text-indigo-400" />
          <span>Benchmark Results & Leaderboard</span>
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Comparative evaluation of candidate models and champion pipeline selection.
        </p>
      </div>

      <ModelRecommendation
        recommendation={recommendation}
        artifactFile={artifact_file}
      />

      {recommendation.metrics && (
        <div className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Champion Model Metrics Overview
          </h3>
          <MetricsCard metrics={recommendation.metrics} taskType={task_type} />
        </div>
      )}

      {task_type === 'classification' && recommendation.metrics?.confusion_matrix && (
        <ConfusionMatrix matrix={recommendation.metrics.confusion_matrix} />
      )}

      {feature_importance.length > 0 && (
        <FeatureImportance features={feature_importance} />
      )}

      <ModelTable
        leaderboard={leaderboard}
        taskType={task_type}
        bestModelName={recommendation.best_model_name}
      />
    </div>
  );
}
