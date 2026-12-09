'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useResume } from '@/context/ResumeContext';
import { analyzeRoleFit } from '@/lib/rolefit/analyzer';
import {
  Layers,
  ChevronDown,
  Plus,
  Check,
  Pencil,
  Copy,
  Star,
  Trash2,
  X,
  Shield,
} from 'lucide-react';

function getScoreBadgeClasses(score: number): string {
  if (score >= 75) {
    return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30 light:bg-emerald-50 light:text-emerald-800 light:border-emerald-300';
  }
  if (score >= 50) {
    return 'bg-amber-500/15 text-amber-300 border-amber-500/30 light:bg-amber-50 light:text-amber-800 light:border-amber-300';
  }
  return 'bg-rose-500/15 text-rose-300 border-rose-500/30 light:bg-rose-50 light:text-rose-700 light:border-rose-300';
}

export default function WorkspaceSwitcher() {
  const {
    versions,
    activeVersion,
    activeVersionId,
    switchVersion,
    createVersion,
    renameVersion,
    duplicateVersion,
    setBaseVersion,
    deleteVersion,
  } = useResume();

  const [isOpen, setIsOpen] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [newName, setNewName] = useState('');
  const [cloneSource, setCloneSource] = useState<'base' | 'current'>('base');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
        setEditingId(null);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        setEditingId(null);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [isOpen]);

  // Compute live RoleFit score per saved version so users can compare applications at a glance
  const versionScores = useMemo(() => {
    const map: Record<string, { hasJD: boolean; score: number; total: number }> = {};
    for (const v of versions) {
      if (!v.jobDescription.trim()) {
        map[v.id] = { hasJD: false, score: 0, total: 0 };
      } else {
        const res = analyzeRoleFit(v.resumeData, v.jobDescription);
        map[v.id] = { hasJD: res.hasJD, score: res.score, total: res.totalKeywords };
      }
    }
    return map;
  }, [versions]);

  const activeScore = versionScores[activeVersionId];

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed) return;
    createVersion(trimmed, cloneSource);
    setNewName('');
    setIsCreating(false);
    setIsOpen(false);
  };

  const startRename = (id: string, currentName: string) => {
    setEditingId(id);
    setEditingName(currentName);
  };

  const commitRename = (id: string) => {
    if (editingName.trim()) {
      renameVersion(id, editingName.trim());
    }
    setEditingId(null);
    setEditingName('');
  };

  return (
    <div ref={containerRef} className="relative no-print print:hidden">
      {/* Compact Top-Bar Switcher Trigger */}
      <button
        type="button"
        data-testid="workspace-switcher-btn"
        aria-haspopup="true"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        title="Switch or manage tailored resume versions stored locally in your browser"
        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-surface border border-border hover:border-primary/60 text-xs font-semibold text-text-primary transition-colors cursor-pointer max-w-[165px] lg:max-w-[235px]"
      >
        <Layers className="w-3.5 h-3.5 text-primary-light shrink-0" />
        <span className="truncate">{activeVersion.name}</span>
        {activeVersion.isBase && (
          <span className="px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider bg-primary/15 text-primary-light border border-primary/30 light:bg-blue-50 light:text-blue-700 light:border-blue-200 shrink-0 hidden sm:inline">
            Base
          </span>
        )}
        {activeScore?.hasJD && activeScore.total > 0 && (
          <span
            className={`px-1.5 py-0.5 rounded-full text-[10px] font-extrabold border shrink-0 ${getScoreBadgeClasses(
              activeScore.score
            )}`}
          >
            {activeScore.score}%
          </span>
        )}
        <ChevronDown
          className={`w-3.5 h-3.5 text-text-muted shrink-0 transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {/* Dropdown Popover */}
      {isOpen && (
        <div
          data-testid="workspace-switcher-menu"
          role="dialog"
          aria-label="Multi-Role Resume Workspace"
          className="absolute left-0 mt-2 w-[330px] sm:w-[375px] rounded-xl bg-surface-light border border-border shadow-2xl z-50 overflow-hidden"
        >
          {/* Header */}
          <div className="px-3.5 py-2.5 border-b border-border bg-surface/60 flex items-center justify-between gap-2">
            <div>
              <div className="text-xs font-bold text-text-primary flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-primary-light" />
                <span>Multi-Role Workspace</span>
                <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-surface-lighter text-text-secondary">
                  {versions.length}
                </span>
              </div>
              <p className="text-[10px] text-text-muted flex items-center gap-1 mt-0.5">
                <Shield className="w-3 h-3 text-emerald-500 shrink-0" />
                <span>Saved 100% locally in your browser</span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-md text-text-muted hover:text-text-primary hover:bg-surface transition-colors cursor-pointer"
              aria-label="Close workspace menu"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Saved Versions List */}
          <div className="max-h-[260px] overflow-y-auto p-2 space-y-1.5">
            {versions.map((ver) => {
              const isActive = ver.id === activeVersionId;
              const scoreInfo = versionScores[ver.id];
              const isEditing = editingId === ver.id;

              return (
                <div
                  key={ver.id}
                  data-testid={`workspace-version-${ver.id}`}
                  className={`rounded-lg border p-2 transition-all ${
                    isActive
                      ? 'bg-primary/10 border-primary/50 light:bg-blue-50/80 light:border-blue-300'
                      : 'bg-surface/60 border-border hover:border-border-light'
                  }`}
                >
                  {isEditing ? (
                    <div className="flex items-center gap-1.5">
                      <input
                        type="text"
                        value={editingName}
                        onChange={(e) => setEditingName(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') commitRename(ver.id);
                          if (e.key === 'Escape') setEditingId(null);
                        }}
                        autoFocus
                        className="input-field py-1 px-2 text-xs flex-1"
                        aria-label="Rename resume version"
                      />
                      <button
                        type="button"
                        onClick={() => commitRename(ver.id)}
                        className="p-1.5 rounded-md bg-emerald-500/15 text-emerald-400 light:bg-emerald-100 light:text-emerald-700 hover:bg-emerald-500/25 cursor-pointer"
                        title="Save name"
                        aria-label="Save version name"
                      >
                        <Check className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="p-1.5 rounded-md bg-surface text-text-muted hover:text-text-primary cursor-pointer"
                        title="Cancel"
                        aria-label="Cancel rename"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          switchVersion(ver.id);
                          setIsOpen(false);
                        }}
                        className="flex-1 min-w-0 text-left flex items-center gap-2 cursor-pointer"
                      >
                        <div
                          className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${
                            isActive
                              ? 'bg-primary text-white'
                              : 'border border-border-light text-transparent'
                          }`}
                        >
                          <Check className="w-2.5 h-2.5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-xs font-semibold text-text-primary truncate">
                              {ver.name}
                            </span>
                            {ver.isBase && (
                              <span className="px-1.5 py-0.2 rounded text-[9px] font-bold uppercase tracking-wider bg-primary/15 text-primary-light border border-primary/30 light:bg-blue-100 light:text-blue-700 light:border-blue-200">
                                Base CV
                              </span>
                            )}
                            {scoreInfo?.hasJD && scoreInfo.total > 0 ? (
                              <span
                                className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold border ${getScoreBadgeClasses(
                                  scoreInfo.score
                                )}`}
                              >
                                {scoreInfo.score}% match
                              </span>
                            ) : (
                              <span className="text-[10px] text-text-muted">No role set</span>
                            )}
                          </div>
                          <div className="text-[10px] text-text-muted truncate mt-0.5">
                            {ver.resumeData.personalInfo.fullName || 'Untitled CV'} &middot;{' '}
                            {ver.resumeData.skills.length} skills
                          </div>
                        </div>
                      </button>

                      {/* Inline Version Actions */}
                      <div className="flex items-center gap-0.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => startRename(ver.id, ver.name)}
                          title="Rename version"
                          aria-label={`Rename ${ver.name}`}
                          className="p-1 rounded text-text-muted hover:text-text-primary hover:bg-surface-lighter/60 transition-colors cursor-pointer"
                        >
                          <Pencil className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => duplicateVersion(ver.id)}
                          title="Duplicate version"
                          aria-label={`Duplicate ${ver.name}`}
                          className="p-1 rounded text-text-muted hover:text-text-primary hover:bg-surface-lighter/60 transition-colors cursor-pointer"
                        >
                          <Copy className="w-3 h-3" />
                        </button>
                        {!ver.isBase && (
                          <button
                            type="button"
                            onClick={() => setBaseVersion(ver.id)}
                            title="Set as Base CV"
                            aria-label={`Set ${ver.name} as Base CV`}
                            className="p-1 rounded text-text-muted hover:text-amber-500 hover:bg-surface-lighter/60 transition-colors cursor-pointer"
                          >
                            <Star className="w-3 h-3" />
                          </button>
                        )}
                        {!ver.isBase && versions.length > 1 && (
                          <button
                            type="button"
                            onClick={() => deleteVersion(ver.id)}
                            title="Delete version"
                            aria-label={`Delete ${ver.name}`}
                            className="p-1 rounded text-text-muted hover:text-danger hover:bg-danger/10 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Create New Tailored Version Footer */}
          <div className="p-2.5 border-t border-border bg-surface/50">
            {isCreating ? (
              <form onSubmit={handleCreateSubmit} className="space-y-2">
                <div>
                  <label htmlFor="new-version-name" className="text-[10px] font-bold uppercase tracking-wider text-text-secondary block mb-1">
                    New Tailored Version Name
                  </label>
                  <input
                    id="new-version-name"
                    data-testid="new-version-name-input"
                    type="text"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="e.g. Consulting – Firm A"
                    autoFocus
                    className="input-field py-1.5 px-2.5 text-xs"
                  />
                </div>

                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex p-0.5 rounded-lg bg-surface border border-border text-[10px] font-semibold">
                    <button
                      type="button"
                      onClick={() => setCloneSource('base')}
                      className={`px-2 py-1 rounded-md transition-colors cursor-pointer ${
                        cloneSource === 'base'
                          ? 'bg-primary text-white'
                          : 'text-text-secondary hover:text-text-primary'
                      }`}
                    >
                      Clone Base CV
                    </button>
                    <button
                      type="button"
                      onClick={() => setCloneSource('current')}
                      className={`px-2 py-1 rounded-md transition-colors cursor-pointer ${
                        cloneSource === 'current'
                          ? 'bg-primary text-white'
                          : 'text-text-secondary hover:text-text-primary'
                      }`}
                    >
                      Clone Current
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setIsCreating(false);
                        setNewName('');
                      }}
                      className="px-2 py-1 rounded-md text-[11px] font-semibold text-text-secondary hover:text-text-primary cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      data-testid="create-version-submit"
                      disabled={!newName.trim()}
                      className="btn btn-primary text-[11px] px-3 py-1 disabled:opacity-40"
                    >
                      Create
                    </button>
                  </div>
                </div>
              </form>
            ) : (
              <button
                type="button"
                data-testid="new-version-toggle-btn"
                onClick={() => setIsCreating(true)}
                className="w-full py-2 px-3 rounded-lg bg-primary/15 text-primary-light border border-primary/30 hover:bg-primary/25 light:bg-blue-50 light:text-blue-700 light:border-blue-200 light:hover:bg-blue-100 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>New Tailored Version</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
