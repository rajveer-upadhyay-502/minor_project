import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Cpu,
  Github,
  BookOpen,
  Menu,
  X,
  Home,
  Database,
  PlayCircle,
  BarChart3,
  Wand2,
  LogIn,
  LogOut,
  User as UserIcon,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const mobileNavItems = [
  { name: 'Home', path: '/', icon: Home },
  { name: '1. Upload Data', path: '/dataset', icon: Database },
  { name: '2. Train AI', path: '/training', icon: PlayCircle },
  { name: '3. Results & Scores', path: '/results', icon: BarChart3 },
  { name: '4. Try Prediction', path: '/prediction', icon: Wand2 },
  { name: 'Guide & Knowledge', path: '/guide', icon: BookOpen },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, userProfile, logout } = useAuth();
  const navigate = useNavigate();

  const displayName =
    userProfile?.displayName ||
    user?.displayName ||
    user?.email?.split('@')[0] ||
    'User';

  const handleLogout = async () => {
    await logout();
    navigate('/auth');
  };

  return (
    <header className="border-b border-neutral-800 bg-black/95 backdrop-blur-md sticky top-0 z-30">
      <div className="h-16 px-4 md:px-6 flex items-center justify-between gap-2">
        <Link to="/" className="flex items-center space-x-3 shrink-0">
          <div className="w-9 h-9 rounded-lg bg-white text-black flex items-center justify-center">
            <Cpu className="w-5 h-5" />
          </div>
          <div className="flex items-center">
            <span className="text-lg md:text-xl font-bold tracking-tight text-white">
              ModelForge
            </span>
            <span className="text-[10px] uppercase tracking-widest ml-2 px-2 py-0.5 rounded bg-neutral-900 text-neutral-300 font-semibold border border-neutral-700">
              AutoML
            </span>
          </div>
        </Link>

        <div className="flex items-center space-x-2.5">
          <Link
            to="/guide"
            className="hidden sm:flex items-center space-x-2 px-3 py-1.5 rounded-lg border border-neutral-700 bg-black hover:bg-white hover:text-black text-white text-xs font-medium transition"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Guide &amp; Knowledge</span>
          </Link>

          {user ? (
            <div className="flex items-center space-x-2">
              <div className="hidden sm:flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-neutral-950 border border-neutral-800 text-xs text-white">
                <UserIcon className="w-3.5 h-3.5 text-neutral-300" />
                <span className="font-semibold max-w-[120px] truncate">{displayName}</span>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border border-neutral-700 bg-black hover:bg-white hover:text-black text-white text-xs font-semibold transition"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            </div>
          ) : (
            <Link
              to="/auth"
              className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg bg-white hover:bg-neutral-200 text-black text-xs font-bold transition"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Sign In</span>
            </Link>
          )}

          <a
            href="https://github.com/rajveer-upadhyay-502/minor_project"
            target="_blank"
            rel="noreferrer"
            className="hidden md:flex p-2 rounded-lg border border-neutral-800 bg-neutral-950 hover:border-white text-neutral-300 hover:text-white transition"
            aria-label="GitHub Repository"
          >
            <Github className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg border border-neutral-800 bg-neutral-950 text-white hover:border-white transition"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="md:hidden border-t border-neutral-800 bg-black px-4 py-3 space-y-1">
          {mobileNavItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                    isActive
                      ? 'bg-white text-black'
                      : 'text-neutral-300 hover:bg-neutral-900 hover:text-white'
                  }`
                }
              >
                <Icon className="w-4 h-4" />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
          {!user && (
            <NavLink
              to="/auth"
              onClick={() => setMobileOpen(false)}
              className="flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-semibold text-white border border-neutral-800"
            >
              <LogIn className="w-4 h-4" />
              <span>Sign In / Sign Up</span>
            </NavLink>
          )}
        </nav>
      )}
    </header>
  );
}
