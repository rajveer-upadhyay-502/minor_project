import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Database, PlayCircle, BarChart3, Wand2, BookOpen } from 'lucide-react';

const workflowItems = [
  { name: 'Home Overview', sub: 'Start here', path: '/', icon: Home },
  { name: '1. Upload Data', sub: 'Dataset Studio', path: '/dataset', icon: Database },
  { name: '2. Train AI', sub: 'AutoML Training', path: '/training', icon: PlayCircle },
  { name: '3. Results & Scores', sub: 'Leaderboard', path: '/results', icon: BarChart3 },
  { name: '4. Try Prediction', sub: 'Live Inference', path: '/prediction', icon: Wand2 },
];

export default function Sidebar() {
  return (
    <aside className="w-64 border-r border-neutral-800 bg-black p-4 flex-col justify-between shrink-0 hidden md:flex">
      <div className="space-y-6">
        <div>
          <div className="px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
            4 Simple Steps
          </div>
          <nav className="space-y-1.5">
            {workflowItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `flex items-center space-x-3 px-3 py-2.5 rounded-xl text-sm transition border ${
                      isActive
                        ? 'bg-white text-black border-white font-semibold'
                        : 'text-neutral-300 border-transparent hover:text-white hover:bg-neutral-950 hover:border-neutral-800'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-black' : 'text-neutral-400'}`} />
                      <div className="min-w-0">
                        <div className="leading-tight truncate">{item.name}</div>
                        <div className={`text-[11px] truncate ${isActive ? 'text-neutral-700' : 'text-neutral-500'}`}>
                          {item.sub}
                        </div>
                      </div>
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="pt-4 border-t border-neutral-900">
          <div className="px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
            Learn
          </div>
          <NavLink
            to="/guide"
            className={({ isActive }) =>
              `flex items-center space-x-3 px-3 py-2.5 rounded-xl text-sm transition border ${
                isActive
                  ? 'bg-white text-black border-white font-semibold'
                  : 'text-neutral-300 border-neutral-800 bg-neutral-950 hover:border-white hover:text-white'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <BookOpen className={`w-4 h-4 shrink-0 ${isActive ? 'text-black' : 'text-neutral-300'}`} />
                <div className="min-w-0">
                  <div className="leading-tight truncate">Guide &amp; Knowledge</div>
                  <div className={`text-[11px] truncate ${isActive ? 'text-neutral-700' : 'text-neutral-500'}`}>
                    Simple &amp; ML terms
                  </div>
                </div>
              </>
            )}
          </NavLink>
        </div>
      </div>

      <div className="p-3.5 rounded-xl bg-neutral-950 border border-neutral-800 text-xs text-neutral-400 space-y-1">
        <div className="font-semibold text-white">ModelForge v1.0</div>
        <div>Simple for learners, built for ML.</div>
      </div>
    </aside>
  );
}
