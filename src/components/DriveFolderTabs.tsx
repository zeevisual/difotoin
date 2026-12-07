'use client';

import React from 'react';
import { Folder, FolderOpen } from 'lucide-react';

export interface DriveFolderTabItem {
  name: string;
  count: number;
}

interface DriveFolderTabsProps {
  folders: DriveFolderTabItem[];
  totalCount: number;
  activeFolder: string;
  onSelectFolder: (folder: string) => void;
}

export default function DriveFolderTabs({
  folders,
  totalCount,
  activeFolder,
  onSelectFolder,
}: DriveFolderTabsProps) {
  const hasSubfolders =
    folders.length > 1 ||
    (folders.length === 1 && folders[0].name !== 'Folder Utama');
  if (!hasSubfolders) return null;

  return (
    <div className="max-w-7xl mx-auto mt-2.5 pt-2.5 border-t border-white/10 flex items-center gap-2 overflow-x-auto pb-1">
      <button
        type="button"
        onClick={() => onSelectFolder('all')}
        className={`shrink-0 inline-flex items-center gap-1.5 font-jakarta font-semibold text-xs px-3 py-1.5 border transition-all ${
          activeFolder === 'all'
            ? 'bg-cyan-400/20 text-cyan-200 border-cyan-400/60 font-bold'
            : 'bg-white/[0.03] text-slate-300 border-white/10 hover:border-white/30'
        }`}
      >
        <FolderOpen className="w-3.5 h-3.5 text-cyan-300" />
        <span>Semua Folder ({totalCount})</span>
      </button>

      {folders.map((folder) => {
        const isActive = activeFolder === folder.name;
        return (
          <button
            key={folder.name}
            type="button"
            onClick={() => onSelectFolder(folder.name)}
            className={`shrink-0 inline-flex items-center gap-1.5 font-jakarta font-semibold text-xs px-3 py-1.5 border transition-all ${
              isActive
                ? 'bg-cyan-400 text-slate-950 border-cyan-400 font-bold'
                : 'bg-white/[0.03] text-slate-300 border-white/10 hover:border-cyan-400/40 hover:text-white'
            }`}
          >
            <Folder className={`w-3.5 h-3.5 ${isActive ? 'text-slate-950' : 'text-cyan-400'}`} />
            <span>
              {folder.name} ({folder.count})
            </span>
          </button>
        );
      })}
    </div>
  );
}
