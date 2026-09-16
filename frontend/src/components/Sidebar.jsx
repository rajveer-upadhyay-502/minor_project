import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Database, PlayCircle, BarChart3, Wand2 } from 'lucide-react';

const navigationItems = [
  { name: 'Dashboard', path: '/', icon: Home },
  { name: 'Dataset Studio', path: '/dataset', icon: Database },
  { name: 'AutoML Training', path: '/training', icon: PlayCircle },
  { name: 'Benchmark Results', path: '/results', icon: BarChart3 },
  { name: 'Inference Playground', path: '/prediction', icon: Wand2 },
];

export default function Sidebar() {
  return (
    <aside className="w-64 border-r border-slate-800 bg-[#0B0F19] p-4 flex flex-col justify-between shrink-0 hidden md:flex">
      <div className="space-y-6">
        <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Workflow
        </div>
        <nav className="space-y-1">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center space-x-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                    isActive
                      ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-500/20 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                  }`
                }
              >
                <Icon className="w-4 h-4" />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-400 space-y-1">
        <div className="font-semibold text-slate-300">ModelForge v1.0</div>
        <div>FastAPI & React Pipeline</div>
      </div>
    </aside>
  );
}
