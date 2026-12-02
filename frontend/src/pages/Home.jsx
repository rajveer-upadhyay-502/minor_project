import React from 'react';
import { Link } from 'react-router-dom';
import { Database, PlayCircle, BarChart3, Wand2, ArrowRight, BookOpen, LogIn } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { user } = useAuth();
  const steps = [
    {
      step: 'Step 1',
      title: 'Upload Your Data',
      mlTerm: 'Dataset Ingestion & Profiling',
      simpleDesc: 'Drop in your spreadsheet (CSV or Excel). We count rows, columns, and check for blank boxes.',
      icon: Database,
      link: '/dataset',
      cta: 'Upload Data',
    },
    {
      step: 'Step 2',
      title: 'Pick What to Predict',
      mlTerm: 'AutoML Training & Validation Split',
      simpleDesc: 'Choose the answer column you want the computer to guess, then start training multiple AI models.',
      icon: PlayCircle,
      link: '/training',
      cta: 'Train Models',
    },
    {
      step: 'Step 3',
      title: 'Check the Winner',
      mlTerm: 'Leaderboard, Metrics & Feature Importance',
      simpleDesc: 'See which AI model scored best, what clues mattered most, and download the winning model.',
      icon: BarChart3,
      link: '/results',
      cta: 'View Results',
    },
    {
      step: 'Step 4',
      title: 'Try Live Predictions',
      mlTerm: 'Real-Time Inference Playground',
      simpleDesc: 'Type in new numbers or words and watch your trained model predict the answer right away.',
      icon: Wand2,
      link: '/prediction',
      cta: 'Try Prediction',
    },
  ];

  return (
    <div className="space-y-10">
      {/* Hero Banner - Strict Black & White */}
      <div className="rounded-3xl border border-neutral-800 bg-neutral-950 p-7 md:p-12">
        <div className="max-w-3xl space-y-6">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white text-black text-xs font-semibold">
            <span>Automated Machine Learning (AutoML)</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Teach a computer to learn from your data in 4 simple steps.
          </h1>

          <div className="space-y-2 text-sm md:text-base text-neutral-300 leading-relaxed">
            <p>
              <span className="text-white font-semibold">In simple words:</span> Give ModelForge a table of past examples, pick which column you want it to predict, and it automatically tests several smart computer programs to find the most accurate one.
            </p>
            <p className="text-xs md:text-sm text-neutral-400">
              <span className="text-neutral-200 font-medium">For technical users:</span> End-to-end tabular AutoML pipeline covering automated imputation, one-hot encoding, parallel classifier/regressor benchmarking, metric evaluation, and serialized `.joblib` inference.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {user ? (
              <Link
                to="/dataset"
                className="flex items-center space-x-2 px-6 py-3 rounded-xl bg-white hover:bg-neutral-200 text-black font-semibold text-sm transition"
              >
                <span>Start Step 1: Upload Data</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            ) : (
              <Link
                to="/auth"
                className="flex items-center space-x-2 px-6 py-3 rounded-xl bg-white hover:bg-neutral-200 text-black font-semibold text-sm transition"
              >
                <LogIn className="w-4 h-4" />
                <span>Sign In / Sign Up to Start</span>
              </Link>
            )}
            <Link
              to="/guide"
              className="flex items-center space-x-2 px-6 py-3 rounded-xl border border-neutral-700 bg-black hover:border-white text-white font-semibold text-sm transition"
            >
              <BookOpen className="w-4 h-4" />
              <span>Open Guide &amp; Knowledge</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 4-Step Workflow Grid */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-white">How ModelForge Works</h2>
            <p className="text-xs text-neutral-400">
              Follow these four steps in order from left to right.
            </p>
          </div>
          <Link
            to="/guide"
            className="text-xs font-semibold text-white underline underline-offset-4 hover:text-neutral-300"
          >
            Confused by any word? Read the Knowledge Page &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.step}
                to={item.link}
                className="group p-6 rounded-2xl border border-neutral-800 bg-neutral-950 hover:border-white transition flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-md bg-white text-black text-xs font-bold">
                      {item.step}
                    </span>
                    <div className="w-10 h-10 rounded-xl border border-neutral-800 bg-black flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-white">{item.title}</h3>
                    <div className="text-[11px] font-mono text-neutral-400 mt-0.5">
                      {item.mlTerm}
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                    {item.simpleDesc}
                  </p>
                </div>

                <div className="flex items-center space-x-1.5 text-xs font-semibold text-white group-hover:translate-x-1 transition">
                  <span>{item.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
