import React from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, ArrowRight, BookOpen } from 'lucide-react';
import ModelRecommendation from '../components/ModelRecommendation';
import MetricsCard from '../components/MetricsCard';
import ModelTable from '../components/ModelTable';
import FeatureImportance from '../components/FeatureImportance';
import ConfusionMatrix from '../components/ConfusionMatrix';

export default function Results({ trainingState }) {
  if (!trainingState || !trainingState.leaderboard) {
    return (
      <div className="p-12 border border-neutral-800 rounded-3xl bg-neutral-950 text-center space-y-4">
        <BarChart3 className="w-10 h-10 text-neutral-500 mx-auto" />
        <h3 className="text-base font-bold text-white">No Results Yet</h3>
        <p className="text-xs sm:text-sm text-neutral-400 max-w-md mx-auto">
          Train an AI model in Step 2 first so we can compare algorithms and show you the winning scores here.
        </p>
        <Link
          to="/training"
          className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-white hover:bg-neutral-200 text-black text-xs font-bold transition"
        >
          <span>Go to Step 2: Train AI</span>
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
    artifact_file = '',
    target_column = ''
  } = trainingState;

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 mb-1">
            Step 3 of 4 &bull; Benchmark Results
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center space-x-2">
            <BarChart3 className="w-6 h-6 text-white" />
            <span>Winning Model &amp; Scoreboard</span>
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1">
            Target predicted: <strong className="text-white font-mono">{target_column}</strong> ({task_type}). See which AI performed best and why.
          </p>
        </div>

        <Link
          to="/guide"
          className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-xl border border-neutral-800 bg-neutral-950 hover:border-white text-xs text-neutral-300 hover:text-white transition self-start"
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>What Do These Scores Mean?</span>
        </Link>
      </div>

      <ModelRecommendation
        recommendation={recommendation}
        artifactFile={artifact_file}
      />

      {recommendation.metrics && (
        <div className="space-y-3">
          <div>
            <h3 className="text-sm font-bold text-white">
              Champion Model Scores (How Well Did It Do?)
            </h3>
            <p className="text-xs text-neutral-400">
              {task_type === 'classification'
                ? 'Higher percentages / closer to 1.0 means better group predictions.'
                : 'R² closer to 1.0 is better; lower error (RMSE / MAE / MSE) is better.'}
            </p>
          </div>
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
