import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Cpu, Github, BookOpen, Menu, X, Home, Database, PlayCircle, BarChart3, Wand2 } from 'lucide-react';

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

  return (
    <header className="border-b border-neutral-800 bg-black/95 backdrop-blur-md sticky top-0 z-30">
      <div className="h-16 px-4 md:px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-3">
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

        <div className="flex items-center space-x-3">
          <Link
            to="/guide"
            className="hidden sm:flex items-center space-x-2 px-3 py-1.5 rounded-lg border border-neutral-700 bg-black hover:bg-white hover:text-black text-white text-xs font-medium transition"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Guide &amp; Knowledge</span>
          </Link>

          <div className="hidden lg:flex items-center space-x-2 px-3 py-1.5 rounded-full bg-neutral-950 border border-neutral-800 text-neutral-300 text-xs font-medium">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            <span>Ready</span>
          </div>

          <a
            href="https://github.com/rajveer-upadhyay-502/minor_project"
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-lg border border-neutral-800 bg-neutral-950 hover:border-white text-neutral-300 hover:text-white transition"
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
        </nav>
      )}
    </header>
  );
}
