import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import {
  Home,
  Database,
  PlayCircle,
  BarChart3,
  Wand2,
  BookOpen,
  History,
  FileSpreadsheet,
  Trash2,
  LogIn,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { datasetService } from '../services/api';

const workflowItems = [
  { name: 'Home Overview', sub: 'Start here', path: '/', icon: Home },
  { name: '1. Upload Data', sub: 'Dataset Studio', path: '/dataset', icon: Database },
  { name: '2. Train AI', sub: 'AutoML Training', path: '/training', icon: PlayCircle },
  { name: '3. Results & Scores', sub: 'Leaderboard', path: '/results', icon: BarChart3 },
  { name: '4. Try Prediction', sub: 'Live Inference', path: '/prediction', icon: Wand2 },
];

export default function Sidebar({
  datasetState,
  setDatasetState,
  setTrainingState,
}) {
  const { user, datasetHistory, trainingHistory, deleteDatasetFromHistory } = useAuth();
  const navigate = useNavigate();

  const handleSelectHistoryDataset = async (item) => {
    let profiling = {
      summary: item.summary || {},
      columns: item.columns || [],
      preview: item.preview || [],
    };

    try {
      const freshProfile = await datasetService.getProfile(item.filename);
      if (freshProfile) {
        profiling = freshProfile;
      }
    } catch {
      // Fallback to cached Firestore profile if local file is unavailable
    }

    if (setDatasetState) {
      setDatasetState({
        filename: item.filename,
        filepath: item.filename,
        profiling,
      });
    }

    const latestTraining = trainingHistory.find(
      (t) => t.datasetFilename === item.filename
    );
    if (setTrainingState) {
      setTrainingState(latestTraining || null);
    }

    navigate('/dataset');
  };

  return (
    <aside className="w-72 border-r border-neutral-800 bg-black p-4 flex-col justify-between shrink-0 hidden md:flex overflow-y-auto">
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

        {/* Per-User Dataset History from Firebase Firestore */}
        <div className="pt-4 border-t border-neutral-900 space-y-2">
          <div className="px-3 flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500 flex items-center space-x-1.5">
              <History className="w-3.5 h-3.5" />
              <span>My Dataset History</span>
            </span>
            {user && (
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded border border-neutral-800 text-neutral-400">
                {datasetHistory.length}
              </span>
            )}
          </div>

          {!user ? (
            <div className="p-3 rounded-xl border border-neutral-800 bg-neutral-950 space-y-2">
              <p className="text-[11px] text-neutral-400 leading-relaxed">
                Sign in to save your uploaded tables and training runs to your personal database.
              </p>
              <Link
                to="/auth"
                className="flex items-center justify-center space-x-1.5 w-full py-1.5 rounded-lg bg-white hover:bg-neutral-200 text-black text-xs font-bold transition"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Sign In</span>
              </Link>
            </div>
          ) : datasetHistory.length === 0 ? (
            <div className="px-3 py-3 rounded-xl border border-neutral-900 bg-neutral-950 text-[11px] text-neutral-500">
              No datasets yet. Upload a CSV or Excel file in Step 1 to see your history here.
            </div>
          ) : (
            <div className="space-y-1.5 max-h-64 overflow-y-auto pr-1">
              {datasetHistory.map((item) => {
                const isActive = datasetState?.filename === item.filename;
                const rows = item.summary?.total_rows;
                const cols = item.summary?.total_columns;
                return (
                  <div
                    key={item.id}
                    onClick={() => handleSelectHistoryDataset(item)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') handleSelectHistoryDataset(item);
                    }}
                    className={`group p-2.5 rounded-xl border text-left cursor-pointer transition space-y-1 ${
                      isActive
                        ? 'bg-neutral-900 border-white'
                        : 'bg-neutral-950 border-neutral-800 hover:border-neutral-500'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-1.5">
                      <div className="flex items-center space-x-1.5 min-w-0">
                        <FileSpreadsheet className="w-3.5 h-3.5 text-white shrink-0" />
                        <span className="text-xs font-semibold text-white truncate">
                          {item.filename}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteDatasetFromHistory(item.id, item.filename);
                        }}
                        className="opacity-0 group-hover:opacity-100 text-neutral-500 hover:text-white transition p-0.5"
                        title="Remove from history"
                        aria-label={`Remove ${item.filename}`}
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="text-[10px] text-neutral-400 font-mono">
                      {rows !== undefined ? `${rows} rows • ${cols} cols` : 'Saved dataset'}
                    </div>

                    {item.lastTrainedTarget && (
                      <div className="inline-block text-[10px] px-1.5 py-0.5 rounded bg-black border border-neutral-700 text-neutral-200 truncate max-w-full">
                        Trained: {item.lastTrainedTarget} ({item.lastTaskType})
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 p-3.5 rounded-xl bg-neutral-950 border border-neutral-800 text-xs text-neutral-400 space-y-1">
        <div className="font-semibold text-white">ModelForge v1.0</div>
        <div>Personal Firebase Workspace</div>
      </div>
    </aside>
  );
}
