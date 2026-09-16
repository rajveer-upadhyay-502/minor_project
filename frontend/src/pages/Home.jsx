import React from 'react';
import { Link } from 'react-router-dom';
import { Database, Play, BarChart3, Wand2, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';

export default function Home() {
  const features = [
    {
      title: 'Smart Dataset Profiling',
      desc: 'Automatic data type detection, missing value ratio analysis, duplicates audit, and statistical distribution.',
      icon: Database,
      link: '/dataset',
      color: 'from-blue-500/20 to-indigo-500/20 text-indigo-400 border-indigo-500/30'
    },
    {
      title: 'Autonomous Model Benchmarking',
      desc: 'Evaluate Random Forest, Gradient Boosting, Ridge, Logistic Regression, Decision Trees, and more in parallel.',
      icon: Play,
      link: '/training',
      color: 'from-purple-500/20 to-pink-500/20 text-purple-400 border-purple-500/30'
    },
    {
      title: 'Leaderboard & Analytics',
      desc: 'Inspect Precision, Recall, F1, ROC-AUC, R², and RMSE scores alongside feature importance rankings.',
      icon: BarChart3,
      link: '/results',
      color: 'from-cyan-500/20 to-blue-500/20 text-cyan-400 border-cyan-500/30'
    },
    {
      title: 'Instant Inference Playground',
      desc: 'Test real-time predictions directly in the browser or download production-ready model artifact pipelines.',
      icon: Wand2,
      link: '/prediction',
      color: 'from-emerald-500/20 to-teal-500/20 text-emerald-400 border-emerald-500/30'
    }
  ];

  return (
    <div className="space-y-10">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-indigo-950/40 via-slate-900/60 to-slate-950 p-8 md:p-12">
        <div className="max-w-2xl space-y-6">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Next-Gen Machine Learning Workflow</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Build, benchmark, and deploy models in seconds.
          </h1>

          <p className="text-sm md:text-base text-slate-300 leading-relaxed">
            ModelForge empowers developers and data scientists with zero-friction automated machine learning. Upload your tabular dataset, and let our engine handle preprocessing, model training, metric evaluation, and champion deployment.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              to="/dataset"
              className="flex items-center space-x-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition shadow-lg shadow-indigo-500/25"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/training"
              className="flex items-center space-x-2 px-6 py-3 rounded-xl border border-slate-700 bg-slate-800/60 hover:bg-slate-800 text-slate-200 font-semibold text-sm transition"
            >
              <span>Explore AutoML</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Feature Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {features.map((item, idx) => {
          const Icon = item.icon;
          return (
            <Link
              key={idx}
              to={item.link}
              className="group p-6 rounded-2xl border border-slate-800 bg-slate-900/40 hover:bg-slate-900/80 hover:border-slate-700 transition flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} border flex items-center justify-center`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-100 group-hover:text-indigo-300 transition">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
              </div>

              <div className="flex items-center space-x-1 text-xs font-semibold text-indigo-400 group-hover:translate-x-1 transition">
                <span>Launch Tool</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
