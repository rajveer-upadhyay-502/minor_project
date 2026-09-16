import React from 'react';
import { Target, TrendingUp, CheckSquare, Zap } from 'lucide-react';

export default function MetricsCard({ metrics = {}, taskType = 'classification' }) {
  if (!metrics || Object.keys(metrics).length === 0) return null;

  const classificationCards = [
    {
      title: 'Accuracy',
      value: metrics.accuracy !== undefined ? `${(metrics.accuracy * 100).toFixed(2)}%` : 'N/A',
      sub: 'Correct predictions ratio',
      icon: Target,
      color: 'text-emerald-400'
    },
    {
      title: 'F1 Score',
      value: metrics.f1_score !== undefined ? metrics.f1_score : 'N/A',
      sub: 'Harmonic mean of precision & recall',
      icon: TrendingUp,
      color: 'text-indigo-400'
    },
    {
      title: 'Precision',
      value: metrics.precision !== undefined ? metrics.precision : 'N/A',
      sub: 'Weighted precision rate',
      icon: CheckSquare,
      color: 'text-cyan-400'
    },
    {
      title: 'Recall',
      value: metrics.recall !== undefined ? metrics.recall : 'N/A',
      sub: 'True positive rate',
      icon: Zap,
      color: 'text-amber-400'
    }
  ];

  const regressionCards = [
    {
      title: 'R² Score',
      value: metrics.r2_score !== undefined ? metrics.r2_score : 'N/A',
      sub: 'Variance explained by model',
      icon: TrendingUp,
      color: 'text-emerald-400'
    },
    {
      title: 'RMSE',
      value: metrics.rmse !== undefined ? metrics.rmse : 'N/A',
      sub: 'Root mean squared error',
      icon: Target,
      color: 'text-indigo-400'
    },
    {
      title: 'MAE',
      value: metrics.mae !== undefined ? metrics.mae : 'N/A',
      sub: 'Mean absolute error',
      icon: CheckSquare,
      color: 'text-cyan-400'
    },
    {
      title: 'MSE',
      value: metrics.mse !== undefined ? metrics.mse : 'N/A',
      sub: 'Mean squared error',
      icon: Zap,
      color: 'text-amber-400'
    }
  ];

  const cards = taskType === 'classification' ? classificationCards : regressionCards;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {cards.map((c, i) => {
        const Icon = c.icon;
        return (
          <div key={i} className="p-4 rounded-xl border border-slate-800 bg-slate-900/40 space-y-2">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-xs font-semibold">{c.title}</span>
              <Icon className={`w-4 h-4 ${c.color}`} />
            </div>
            <div className={`text-2xl font-bold font-mono ${c.color}`}>{c.value}</div>
            <p className="text-[11px] text-slate-500 leading-tight">{c.sub}</p>
          </div>
        );
      })}
    </div>
  );
}
