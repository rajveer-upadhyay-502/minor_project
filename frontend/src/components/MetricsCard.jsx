import React from 'react';
import { Target, TrendingUp, CheckSquare, Zap } from 'lucide-react';

export default function MetricsCard({ metrics = {}, taskType = 'classification' }) {
  if (!metrics || Object.keys(metrics).length === 0) return null;

  const classificationCards = [
    {
      title: 'Accuracy (Overall Correct)',
      value: metrics.accuracy !== undefined ? `${(metrics.accuracy * 100).toFixed(2)}%` : 'N/A',
      sub: 'How many out of 100 guesses were right.',
      icon: Target,
    },
    {
      title: 'F1 Score (Balanced Grade)',
      value: metrics.f1_score !== undefined ? metrics.f1_score : 'N/A',
      sub: '0 to 1 balance of Precision & Recall (1.0 is best).',
      icon: TrendingUp,
    },
    {
      title: 'Precision (Trustworthiness)',
      value: metrics.precision !== undefined ? metrics.precision : 'N/A',
      sub: 'When it predicts a group, how often it is right.',
      icon: CheckSquare,
    },
    {
      title: 'Recall (Catch Rate)',
      value: metrics.recall !== undefined ? metrics.recall : 'N/A',
      sub: 'How many real cases it successfully found.',
      icon: Zap,
    }
  ];

  const regressionCards = [
    {
      title: 'R² Score (Pattern Fit)',
      value: metrics.r2_score !== undefined ? metrics.r2_score : 'N/A',
      sub: 'Closer to 1.0 means stronger pattern learning.',
      icon: TrendingUp,
    },
    {
      title: 'RMSE (Typical Big Error)',
      value: metrics.rmse !== undefined ? metrics.rmse : 'N/A',
      sub: 'Root Mean Squared Error (lower is better).',
      icon: Target,
    },
    {
      title: 'MAE (Average Miss)',
      value: metrics.mae !== undefined ? metrics.mae : 'N/A',
      sub: 'Mean Absolute Error — average distance from truth.',
      icon: CheckSquare,
    },
    {
      title: 'MSE (Squared Error)',
      value: metrics.mse !== undefined ? metrics.mse : 'N/A',
      sub: 'Mean Squared Error (lower is better).',
      icon: Zap,
    }
  ];

  const cards = taskType === 'classification' ? classificationCards : regressionCards;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((c, i) => {
        const Icon = c.icon;
        return (
          <div key={i} className="p-4 rounded-xl border border-neutral-800 bg-neutral-950 space-y-2">
            <div className="flex items-center justify-between text-neutral-300">
              <span className="text-xs font-bold">{c.title}</span>
              <Icon className="w-4 h-4 text-white shrink-0" />
            </div>
            <div className="text-2xl font-bold font-mono text-white">{c.value}</div>
            <p className="text-[11px] text-neutral-400 leading-snug">{c.sub}</p>
          </div>
        );
      })}
    </div>
  );
}
