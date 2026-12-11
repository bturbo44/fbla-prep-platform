import React, { useState } from 'react';
import {
  LayoutDashboard,
  BookOpen,
  Layers,
  Award,
  Flame,
  Target,
  Bookmark,
  AlertCircle,
  Library,
  BarChart3,
  Settings,
  Sun,
  Moon,
  Menu,
  X,
  Trophy,
  LogOut,
  User as UserIcon,
} from 'lucide-react';
import type { AuthUser, NavPage } from '../types';

interface LayoutProps {
  activePage: NavPage;
  onNavigate: (page: NavPage) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  missedCount: number;
  bookmarkedCount: number;
  totalQuestions: number;
  dailyCompletedToday: boolean;
  user: AuthUser;
  onLogout: () => void;
  children: React.ReactNode;
}

interface NavItem {
  id: NavPage;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  section: 'core' | 'review' | 'insights';
}

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, section: 'core' },
  { id: 'practice', label: 'Practice Modes', icon: BookOpen, section: 'core' },
  { id: 'combined', label: 'Combined Practice', icon: Layers, section: 'core' },
  { id: 'exam', label: 'Competition Sim', icon: Award, section: 'core' },
  { id: 'daily', label: 'Daily Challenge', icon: Flame, section: 'core' },
  { id: 'weak-areas', label: 'Weak Areas', icon: Target, section: 'review' },
  { id: 'missed', label: 'Missed Questions', icon: AlertCircle, section: 'review' },
  { id: 'bookmarked', label: 'Bookmarked', icon: Bookmark, section: 'review' },
  { id: 'reference', label: 'Reference Center', icon: Library, section: 'insights' },
  { id: 'statistics', label: 'Statistics & History', icon: BarChart3, section: 'insights' },
  { id: 'settings', label: 'Settings & Backup', icon: Settings, section: 'insights' },
];

export const Layout: React.FC<LayoutProps> = ({
  activePage,
  onNavigate,
  theme,
  onToggleTheme,
  missedCount,
  bookmarkedCount,
  totalQuestions,
  dailyCompletedToday,
  user,
  onLogout,
  children,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: NavPage) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  const renderSection = (section: NavItem['section'], title: string) => (
    <div className="mb-5">
      <div className="px-3 mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
        {title}
      </div>
      <div className="space-y-0.5">
        {NAV_ITEMS.filter((i) => i.section === section).map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/20'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80'
              }`}
            >
              <span className="flex items-center gap-2.5 truncate">
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400 dark:text-slate-400'}`} />
                <span className="truncate">{item.label}</span>
              </span>
              {item.id === 'missed' && missedCount > 0 && (
                <span
                  className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-rose-100 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300'
                  }`}
                >
                  {missedCount}
                </span>
              )}
              {item.id === 'bookmarked' && bookmarkedCount > 0 && (
                <span
                  className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-amber-100 text-amber-700 dark:bg-amber-950/70 dark:text-amber-300'
                  }`}
                >
                  {bookmarkedCount}
                </span>
              )}
              {item.id === 'daily' && (
                <span
                  className={`w-2 h-2 rounded-full ${
                    dailyCompletedToday
                      ? 'bg-emerald-400'
                      : isActive
                      ? 'bg-amber-300'
                      : 'bg-amber-500'
                  }`}
                  title={dailyCompletedToday ? 'Completed today' : 'Ready for today'}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );

  const sidebarContent = (
    <div className="flex flex-col h-full">
      <div className="px-4 py-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <button
          onClick={() => handleNav('dashboard')}
          className="flex items-center gap-2.5 text-left"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-blue-600 flex items-center justify-center shadow-md shadow-indigo-600/20">
            <Trophy className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="font-bold text-sm leading-tight text-slate-900 dark:text-white">
              FBLA Prep Pro
            </div>
            <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {totalQuestions.toLocaleString()} Original Questions
            </div>
          </div>
        </button>
        <button
          onClick={() => setMobileOpen(false)}
          className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          aria-label="Close navigation"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        {renderSection('core', 'Train & Compete')}
        {renderSection('review', 'Targeted Review')}
        {renderSection('insights', 'Study & Analytics')}
      </nav>

      <div className="p-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
        <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-800">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-7 h-7 rounded-lg bg-indigo-600/15 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-300 flex items-center justify-center shrink-0">
              <UserIcon className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                {user.displayName}
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                @{user.username}
              </div>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors shrink-0"
            title="Sign out"
            aria-label="Sign out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>

        <button
          onClick={onToggleTheme}
          className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 hover:bg-slate-200/80 dark:hover:bg-slate-800 transition-colors"
        >
          <span className="flex items-center gap-2.5">
            {theme === 'dark' ? (
              <Moon className="w-4 h-4 text-indigo-400" />
            ) : (
              <Sun className="w-4 h-4 text-amber-500" />
            )}
            <span>{theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</span>
          </span>
          <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
            Switch
          </span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 z-30">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] bg-white dark:bg-slate-900 h-full shadow-2xl z-10">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Mobile Top Header */}
        <header className="lg:hidden sticky top-0 z-20 bg-white/90 dark:bg-slate-900/90 backdrop-blur border-b border-slate-200 dark:border-slate-800 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              className="p-2 -ml-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Open navigation"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <span className="font-bold text-sm">FBLA Prep Pro</span>
            </div>
          </div>
          <button
            onClick={onToggleTheme}
            className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </header>

        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {children}
        </main>
      </div>
    </div>
  );
};
