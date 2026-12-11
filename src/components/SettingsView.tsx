import React, { useRef, useState } from 'react';
import { Download, Upload, Trash2, Sun, Moon, CheckCircle2, AlertTriangle } from 'lucide-react';
import type { UserProgress, UserSettings } from '../types';
import { exportProgressJson, parseImportedProgress } from '../utils/storage';

interface SettingsViewProps {
  progress: UserProgress;
  onUpdateSettings: (patch: Partial<UserSettings>) => void;
  onImportProgress: (imported: UserProgress) => void;
  onResetProgress: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  progress,
  onUpdateSettings,
  onImportProgress,
  onResetProgress,
}) => {
  const { settings } = progress;
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [statusMsg, setStatusMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleExport = () => {
    const json = exportProgressJson(progress);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fbla-prep-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg({ type: 'success', text: 'Backup JSON file downloaded successfully.' });
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const parsed = parseImportedProgress(String(reader.result ?? ''));
      if (!parsed) {
        setStatusMsg({
          type: 'error',
          text: 'Invalid backup file. Please choose a JSON file exported from FBLA Prep Pro.',
        });
        return;
      }
      onImportProgress(parsed);
      setStatusMsg({
        type: 'success',
        text: `Progress restored! Loaded ${parsed.sessions.length} sessions and ${Object.keys(parsed.questionStats).length} question records.`,
      });
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="max-w-3xl space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Settings & Data Backup
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          All study data is stored 100% locally in your browser (separate from the static question bank). Export JSON backups anytime to sync across devices.
        </p>
      </div>

      {statusMsg && (
        <div
          className={`p-4 rounded-xl border text-sm flex items-center gap-2.5 ${
            statusMsg.type === 'success'
              ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900 text-emerald-800 dark:text-emerald-200'
              : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-900 text-rose-800 dark:text-rose-200'
          }`}
        >
          {statusMsg.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          ) : (
            <AlertTriangle className="w-4 h-4 shrink-0" />
          )}
          <span>{statusMsg.text}</span>
        </div>
      )}

      {/* Study Preferences */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-5">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">Study Preferences</h2>

        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="text-sm font-semibold text-slate-900 dark:text-white">Appearance Theme</div>
            <div className="text-xs text-slate-500">Switch between Dark Mode and Light Mode</div>
          </div>
          <button
            onClick={() => onUpdateSettings({ theme: settings.theme === 'dark' ? 'light' : 'dark' })}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-800 dark:text-slate-100"
          >
            {settings.theme === 'dark' ? <Moon className="w-4 h-4 text-indigo-400" /> : <Sun className="w-4 h-4 text-amber-500" />}
            {settings.theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
          </button>
        </div>

        <div className="flex items-center justify-between gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
          <div>
            <div className="text-sm font-semibold text-slate-900 dark:text-white">Randomize Answer Choice Order</div>
            <div className="text-xs text-slate-500">Shuffles A/B/C/D on every question so you memorize concepts, never letters</div>
          </div>
          <input
            type="checkbox"
            checked={settings.randomizeAnswers}
            onChange={(e) => onUpdateSettings({ randomizeAnswers: e.target.checked })}
            className="w-5 h-5 accent-indigo-600 rounded"
          />
        </div>

        <div className="flex items-center justify-between gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
          <div>
            <div className="text-sm font-semibold text-slate-900 dark:text-white">Auto-Remove Missed Question on Correct Answer</div>
            <div className="text-xs text-slate-500">Automatically clears a question from your Missed Queue once you answer it correctly</div>
          </div>
          <input
            type="checkbox"
            checked={settings.removeMissedOnCorrect}
            onChange={(e) => onUpdateSettings({ removeMissedOnCorrect: e.target.checked })}
            className="w-5 h-5 accent-indigo-600 rounded"
          />
        </div>

        <div className="flex items-center justify-between gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
          <div>
            <div className="text-sm font-semibold text-slate-900 dark:text-white">Show Keyboard Shortcut Hints</div>
            <div className="text-xs text-slate-500">Display 1–4 / A–D / Arrow / Flag shortcuts during quizzes</div>
          </div>
          <input
            type="checkbox"
            checked={settings.showKeyboardShortcuts}
            onChange={(e) => onUpdateSettings({ showKeyboardShortcuts: e.target.checked })}
            className="w-5 h-5 accent-indigo-600 rounded"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">
              Default Practice Question Count
            </label>
            <input
              type="number"
              min={5}
              max={100}
              value={settings.defaultQuestionCount}
              onChange={(e) =>
                onUpdateSettings({
                  defaultQuestionCount: Math.max(5, Math.min(100, Number(e.target.value) || 25)),
                })
              }
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">
              Default Exam Timer (Minutes)
            </label>
            <input
              type="number"
              min={10}
              max={180}
              value={settings.defaultExamTimeMinutes}
              onChange={(e) =>
                onUpdateSettings({
                  defaultExamTimeMinutes: Math.max(10, Math.min(180, Number(e.target.value) || 50)),
                })
              }
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold"
            />
          </div>
        </div>
      </div>

      {/* JSON Export / Import */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          Export & Restore Progress (JSON)
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Save a local JSON snapshot of all your scores, missed questions, bookmarks, streaks, and daily challenges—or transfer your progress to another computer or browser.
        </p>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={handleExport}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold"
          >
            <Download className="w-4 h-4" />
            Export Progress JSON
          </button>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-sm font-bold"
          >
            <Upload className="w-4 h-4" />
            Import Backup JSON
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportFile}
            className="hidden"
          />
        </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-rose-200 dark:border-rose-900/50 p-5 sm:p-6 space-y-3">
        <h2 className="text-base font-bold text-rose-600 dark:text-rose-400">Reset All Local Progress</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Permanently erases your session history, streaks, missed queue, and bookmarks from this browser. Export a backup first if you want to keep a copy.
        </p>
        {!confirmReset ? (
          <button
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 text-xs font-bold hover:bg-rose-100"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Reset Progress...
          </button>
        ) : (
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => {
                onResetProgress();
                setConfirmReset(false);
                setStatusMsg({ type: 'success', text: 'All local progress has been reset.' });
              }}
              className="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold"
            >
              Confirm Permanent Reset
            </button>
            <button
              onClick={() => setConfirmReset(false)}
              className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
