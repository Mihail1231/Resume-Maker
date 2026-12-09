'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, useRef, useMemo } from 'react';
import {
  ResumeData,
  ResumeWorkspaceStore,
  ResumeWorkspaceVersion,
  DEFAULT_RESUME_DATA,
  SAMPLE_RESUME_DATA,
  WorkExperience,
  Education,
  Project,
  TemplateName,
  SpacingOption,
  SectionId,
} from '@/types/resume';
import {
  BUSINESS_SAMPLE_RESUME_DATA,
  STUDENT_SAMPLE_RESUME_DATA,
} from '@/lib/rolefit/demoData';
import {
  ROLEFIT_JD_STORAGE_KEY,
  ROLEFIT_PRESET_STORAGE_KEY,
} from '@/lib/rolefit/analyzer';

export const ROLEFIT_WORKSPACES_STORAGE_KEY = 'rolefit_workspaces_v1';
const LEGACY_RESUME_STORAGE_KEY = 'resume_maker_data';

function generateId(prefix = 'id'): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`;
}

function cloneResumeData(data: ResumeData): ResumeData {
  return JSON.parse(JSON.stringify(data)) as ResumeData;
}

function normalizeResumeData(raw: Partial<ResumeData> | null | undefined): ResumeData {
  if (!raw || typeof raw !== 'object') {
    return cloneResumeData(DEFAULT_RESUME_DATA);
  }
  const hasPhoto = Boolean(raw.personalInfo?.profileImage?.trim());
  return {
    ...cloneResumeData(DEFAULT_RESUME_DATA),
    ...raw,
    personalInfo: {
      ...DEFAULT_RESUME_DATA.personalInfo,
      ...(raw.personalInfo || {}),
      profileImage: hasPhoto ? raw.personalInfo?.profileImage : undefined,
    },
    workExperience: Array.isArray(raw.workExperience) ? raw.workExperience : [],
    education: Array.isArray(raw.education) ? raw.education : [],
    projects: Array.isArray(raw.projects) ? raw.projects : [],
    skills: Array.isArray(raw.skills) ? raw.skills : [],
    languages: Array.isArray(raw.languages) ? raw.languages : [],
    certifications: Array.isArray(raw.certifications) ? raw.certifications : [],
    showProfileImage: hasPhoto ? Boolean(raw.showProfileImage ?? true) : false,
    sectionOrder:
      Array.isArray(raw.sectionOrder) && raw.sectionOrder.length > 0
        ? raw.sectionOrder
        : DEFAULT_RESUME_DATA.sectionOrder,
  };
}

function createInitialBaseStore(
  resumeData: ResumeData = DEFAULT_RESUME_DATA,
  jobDescription = '',
  selectedPresetId: string | null = null
): ResumeWorkspaceStore {
  const baseVersion: ResumeWorkspaceVersion = {
    id: 'base-cv',
    name: 'Base CV',
    isBase: true,
    resumeData: cloneResumeData(resumeData),
    jobDescription,
    selectedPresetId,
    updatedAt: new Date().toISOString(),
  };
  return {
    activeVersionId: baseVersion.id,
    versions: [baseVersion],
  };
}

function normalizeWorkspaceStore(raw: unknown): ResumeWorkspaceStore | null {
  if (!raw || typeof raw !== 'object') return null;
  const candidate = raw as Partial<ResumeWorkspaceStore>;
  if (!Array.isArray(candidate.versions) || candidate.versions.length === 0) return null;

  const versions: ResumeWorkspaceVersion[] = candidate.versions
    .filter((v): v is ResumeWorkspaceVersion => Boolean(v && typeof v === 'object' && v.id))
    .map((v, idx) => ({
      id: String(v.id),
      name: typeof v.name === 'string' && v.name.trim() ? v.name.trim() : idx === 0 ? 'Base CV' : `Version ${idx + 1}`,
      isBase: Boolean(v.isBase),
      resumeData: normalizeResumeData(v.resumeData),
      jobDescription: typeof v.jobDescription === 'string' ? v.jobDescription : '',
      selectedPresetId: typeof v.selectedPresetId === 'string' ? v.selectedPresetId : null,
      updatedAt: typeof v.updatedAt === 'string' ? v.updatedAt : new Date().toISOString(),
    }));

  if (versions.length === 0) return null;

  // Ensure exactly one base version exists
  if (!versions.some((v) => v.isBase)) {
    versions[0].isBase = true;
  } else {
    let seenBase = false;
    for (const v of versions) {
      if (v.isBase) {
        if (seenBase) v.isBase = false;
        seenBase = true;
      }
    }
  }

  const activeExists = versions.some((v) => v.id === candidate.activeVersionId);
  return {
    activeVersionId: activeExists && candidate.activeVersionId ? candidate.activeVersionId : versions[0].id,
    versions,
  };
}

interface ResumeContextType {
  resumeData: ResumeData;
  setResumeData: React.Dispatch<React.SetStateAction<ResumeData>>;

  // Multi-Role Workspace state & actions
  versions: ResumeWorkspaceVersion[];
  activeVersion: ResumeWorkspaceVersion;
  activeVersionId: string;
  jobDescription: string;
  selectedPresetId: string | null;
  setJobDescription: (text: string, presetId?: string | null) => void;
  selectPresetJobDescription: (presetId: string, description: string) => void;
  clearJobDescription: () => void;
  switchVersion: (id: string) => void;
  createVersion: (name: string, source?: 'base' | 'current') => ResumeWorkspaceVersion;
  renameVersion: (id: string, newName: string) => void;
  duplicateVersion: (id: string) => ResumeWorkspaceVersion | null;
  setBaseVersion: (id: string) => void;
  deleteVersion: (id: string) => void;

  // Resume content updaters (operate on active version)
  updatePersonalInfo: (field: string, value: string) => void;
  updateProfileImage: (file: File) => void;
  removeProfileImage: () => void;
  updateSummary: (value: string) => void;

  addWorkExperience: () => void;
  updateWorkExperience: (id: string, field: string, value: string | boolean | string[]) => void;
  removeWorkExperience: (id: string) => void;
  moveWorkExperience: (id: string, direction: 'up' | 'down') => void;

  addEducation: () => void;
  updateEducation: (id: string, field: string, value: string | boolean) => void;
  removeEducation: (id: string) => void;

  addProject: () => void;
  updateProject: (id: string, field: string, value: string | string[]) => void;
  removeProject: (id: string) => void;

  updateSkills: (skills: string[]) => void;
  addSkillTag: (skill: string) => void;
  appendBulletToEntry: (
    targetType: 'experience' | 'project',
    entryId: string,
    bulletText: string
  ) => void;
  replaceBulletText: (
    targetType: 'experience' | 'project',
    entryId: string,
    bulletIndex: number,
    newText: string
  ) => void;
  updateLanguages: (languages: string[]) => void;
  updateCertifications: (certifications: string[]) => void;

  setTemplate: (template: TemplateName) => void;
  setThemeColor: (color: string) => void;
  setFontFamily: (font: string) => void;
  setSpacing: (spacing: SpacingOption) => void;
  setShowProfileImage: (show: boolean) => void;

  updateSectionOrder: (order: SectionId[]) => void;
  moveSection: (id: SectionId, direction: 'up' | 'down') => void;

  loadSampleData: () => void;
  loadStudentSampleData: () => void;
  loadBusinessSampleData: () => void;
  importParsedResume: (data: ResumeData) => void;
  resetData: () => void;
  exportJSON: () => void;
  importJSON: (file: File) => void;
}

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

export function ResumeProvider({ children }: { children: React.ReactNode }) {
  const [store, setStore] = useState<ResumeWorkspaceStore>(() => createInitialBaseStore());
  const initialLoadDone = useRef(false);

  const activeVersion = useMemo(() => {
    return store.versions.find((v) => v.id === store.activeVersionId) || store.versions[0];
  }, [store]);

  const resumeData = activeVersion.resumeData;
  const jobDescription = activeVersion.jobDescription;
  const selectedPresetId = activeVersion.selectedPresetId;

  // Hydrate Multi-Role Workspace from localStorage (with seamless legacy migration) or ?sample= param
  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      try {
        // 1. Load existing v1 multi-role workspace or migrate legacy single-resume storage
        let loadedStore: ResumeWorkspaceStore | null = null;
        const rawWorkspaces = localStorage.getItem(ROLEFIT_WORKSPACES_STORAGE_KEY);
        if (rawWorkspaces) {
          loadedStore = normalizeWorkspaceStore(JSON.parse(rawWorkspaces));
        }

        if (!loadedStore) {
          const legacyResumeRaw = localStorage.getItem(LEGACY_RESUME_STORAGE_KEY);
          const legacyJd = localStorage.getItem(ROLEFIT_JD_STORAGE_KEY) || '';
          const legacyPreset = localStorage.getItem(ROLEFIT_PRESET_STORAGE_KEY);

          if (legacyResumeRaw) {
            const parsedLegacy = normalizeResumeData(JSON.parse(legacyResumeRaw));
            loadedStore = createInitialBaseStore(parsedLegacy, legacyJd, legacyPreset);
          } else if (legacyJd) {
            loadedStore = createInitialBaseStore(DEFAULT_RESUME_DATA, legacyJd, legacyPreset);
          }
        }

        // 2. Check optional ?sample= query parameter (static-export safe)
        const params = new URLSearchParams(window.location.search);
        const sampleParam = params.get('sample');
        let sampleDataToApply: ResumeData | null = null;
        if (sampleParam === 'true' || sampleParam === 'student') {
          sampleDataToApply = STUDENT_SAMPLE_RESUME_DATA;
        } else if (sampleParam === 'business' || sampleParam === 'hsg') {
          sampleDataToApply = BUSINESS_SAMPLE_RESUME_DATA;
        } else if (sampleParam === 'senior') {
          sampleDataToApply = SAMPLE_RESUME_DATA;
        }

        if (sampleDataToApply) {
          if (loadedStore) {
            // Apply sample into the active version without wiping other saved tailored versions
            const activeId = loadedStore.activeVersionId;
            loadedStore = {
              ...loadedStore,
              versions: loadedStore.versions.map((v) =>
                v.id === activeId
                  ? {
                      ...v,
                      resumeData: cloneResumeData(sampleDataToApply!),
                      updatedAt: new Date().toISOString(),
                    }
                  : v
              ),
            };
          } else {
            loadedStore = createInitialBaseStore(sampleDataToApply);
          }

          // Strip ?sample= after initial load so subsequent page reloads (F5) preserve user edits & workspace versions
          try {
            params.delete('sample');
            const nextQuery = params.toString();
            const nextUrl = `${window.location.pathname}${nextQuery ? `?${nextQuery}` : ''}${window.location.hash}`;
            window.history.replaceState({}, '', nextUrl);
          } catch {
            // ignore history API errors
          }
        }

        if (loadedStore) {
          setStore(loadedStore);
        }
      } catch {
        // ignore parse errors
      }
      initialLoadDone.current = true;
    });

    return () => {
      cancelled = true;
    };
  }, []);

  // Persist workspace store + keep legacy keys mirrored for active version
  useEffect(() => {
    if (!initialLoadDone.current) return;
    try {
      localStorage.setItem(ROLEFIT_WORKSPACES_STORAGE_KEY, JSON.stringify(store));
      const current = store.versions.find((v) => v.id === store.activeVersionId) || store.versions[0];
      if (current) {
        localStorage.setItem(LEGACY_RESUME_STORAGE_KEY, JSON.stringify(current.resumeData));
        localStorage.setItem(ROLEFIT_JD_STORAGE_KEY, current.jobDescription);
        if (current.selectedPresetId) {
          localStorage.setItem(ROLEFIT_PRESET_STORAGE_KEY, current.selectedPresetId);
        } else {
          localStorage.removeItem(ROLEFIT_PRESET_STORAGE_KEY);
        }
      }
    } catch {
      // ignore quota errors
    }
  }, [store]);

  // Helper: update active version's resumeData
  const setResumeData: React.Dispatch<React.SetStateAction<ResumeData>> = useCallback((updater) => {
    setStore((prev) => {
      const now = new Date().toISOString();
      return {
        ...prev,
        versions: prev.versions.map((v) => {
          if (v.id !== prev.activeVersionId) return v;
          const nextData =
            typeof updater === 'function'
              ? (updater as (prevState: ResumeData) => ResumeData)(v.resumeData)
              : updater;
          return { ...v, resumeData: nextData, updatedAt: now };
        }),
      };
    });
  }, []);

  // --- Job Description updaters (scoped to active workspace version) ---
  const setJobDescription = useCallback((text: string, presetId: string | null = null) => {
    setStore((prev) => {
      const now = new Date().toISOString();
      return {
        ...prev,
        versions: prev.versions.map((v) =>
          v.id === prev.activeVersionId
            ? { ...v, jobDescription: text, selectedPresetId: presetId, updatedAt: now }
            : v
        ),
      };
    });
  }, []);

  const selectPresetJobDescription = useCallback((presetId: string, description: string) => {
    setStore((prev) => {
      const now = new Date().toISOString();
      return {
        ...prev,
        versions: prev.versions.map((v) =>
          v.id === prev.activeVersionId
            ? { ...v, jobDescription: description, selectedPresetId: presetId, updatedAt: now }
            : v
        ),
      };
    });
  }, []);

  const clearJobDescription = useCallback(() => {
    setStore((prev) => {
      const now = new Date().toISOString();
      return {
        ...prev,
        versions: prev.versions.map((v) =>
          v.id === prev.activeVersionId
            ? { ...v, jobDescription: '', selectedPresetId: null, updatedAt: now }
            : v
        ),
      };
    });
  }, []);

  // --- Multi-Role Workspace Operations ---
  const switchVersion = useCallback((id: string) => {
    setStore((prev) => {
      if (!prev.versions.some((v) => v.id === id)) return prev;
      return { ...prev, activeVersionId: id };
    });
  }, []);

  const createVersion = useCallback(
    (name: string, source: 'base' | 'current' = 'base'): ResumeWorkspaceVersion => {
      const cleanName = name.trim() || `Tailored CV ${store.versions.length + 1}`;
      const baseVer = store.versions.find((v) => v.isBase) || activeVersion;
      const sourceVer = source === 'base' ? baseVer : activeVersion;

      const created: ResumeWorkspaceVersion = {
        id: generateId('ver'),
        name: cleanName,
        isBase: false,
        resumeData: cloneResumeData(sourceVer.resumeData),
        jobDescription: '',
        selectedPresetId: null,
        updatedAt: new Date().toISOString(),
      };

      setStore((prev) => ({
        activeVersionId: created.id,
        versions: [...prev.versions, created],
      }));

      return created;
    },
    [store.versions, activeVersion]
  );

  const renameVersion = useCallback((id: string, newName: string) => {
    const trimmed = newName.trim();
    if (!trimmed) return;
    setStore((prev) => ({
      ...prev,
      versions: prev.versions.map((v) =>
        v.id === id ? { ...v, name: trimmed, updatedAt: new Date().toISOString() } : v
      ),
    }));
  }, []);

  const duplicateVersion = useCallback(
    (id: string): ResumeWorkspaceVersion | null => {
      const target = store.versions.find((v) => v.id === id);
      if (!target) return null;

      const copy: ResumeWorkspaceVersion = {
        id: generateId('ver'),
        name: `${target.name} (Copy)`,
        isBase: false,
        resumeData: cloneResumeData(target.resumeData),
        jobDescription: target.jobDescription,
        selectedPresetId: target.selectedPresetId,
        updatedAt: new Date().toISOString(),
      };

      setStore((prev) => ({
        activeVersionId: copy.id,
        versions: [...prev.versions, copy],
      }));

      return copy;
    },
    [store.versions]
  );

  const setBaseVersion = useCallback((id: string) => {
    setStore((prev) => {
      if (!prev.versions.some((v) => v.id === id)) return prev;
      return {
        ...prev,
        versions: prev.versions.map((v) => ({
          ...v,
          isBase: v.id === id,
        })),
      };
    });
  }, []);

  const deleteVersion = useCallback((id: string) => {
    setStore((prev) => {
      if (prev.versions.length <= 1) return prev;
      const target = prev.versions.find((v) => v.id === id);
      if (!target || target.isBase) return prev;
      const remaining = prev.versions.filter((v) => v.id !== id);
      const nextActive =
        prev.activeVersionId === id
          ? (remaining.find((v) => v.isBase) || remaining[0]).id
          : prev.activeVersionId;
      return {
        activeVersionId: nextActive,
        versions: remaining,
      };
    });
  }, []);

  // --- Resume Content Updaters ---
  const updatePersonalInfo = useCallback(
    (field: string, value: string) => {
      setResumeData((prev) => ({
        ...prev,
        personalInfo: { ...prev.personalInfo, [field]: value },
      }));
    },
    [setResumeData]
  );

  const updateProfileImage = useCallback(
    (file: File) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const MAX_SIZE = 300;
          let w = img.width;
          let h = img.height;
          if (w > MAX_SIZE || h > MAX_SIZE) {
            const ratio = Math.min(MAX_SIZE / w, MAX_SIZE / h);
            w = Math.round(w * ratio);
            h = Math.round(h * ratio);
          }
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0, w, h);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
          setResumeData((prev) => ({
            ...prev,
            showProfileImage: true,
            personalInfo: { ...prev.personalInfo, profileImage: dataUrl },
          }));
        };
        img.src = e.target?.result as string;
      };
      reader.readAsDataURL(file);
    },
    [setResumeData]
  );

  const removeProfileImage = useCallback(() => {
    setResumeData((prev) => ({
      ...prev,
      showProfileImage: false,
      personalInfo: { ...prev.personalInfo, profileImage: undefined },
    }));
  }, [setResumeData]);

  const updateSummary = useCallback(
    (value: string) => {
      setResumeData((prev) => ({ ...prev, summary: value }));
    },
    [setResumeData]
  );

  // --- Work Experience ---
  const addWorkExperience = useCallback(() => {
    const newExp: WorkExperience = {
      id: generateId('exp'),
      company: '',
      position: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: [''],
    };
    setResumeData((prev) => ({
      ...prev,
      workExperience: [...prev.workExperience, newExp],
    }));
  }, [setResumeData]);

  const updateWorkExperience = useCallback(
    (id: string, field: string, value: string | boolean | string[]) => {
      setResumeData((prev) => ({
        ...prev,
        workExperience: prev.workExperience.map((exp) =>
          exp.id === id ? { ...exp, [field]: value } : exp
        ),
      }));
    },
    [setResumeData]
  );

  const removeWorkExperience = useCallback(
    (id: string) => {
      setResumeData((prev) => ({
        ...prev,
        workExperience: prev.workExperience.filter((exp) => exp.id !== id),
      }));
    },
    [setResumeData]
  );

  const moveWorkExperience = useCallback(
    (id: string, direction: 'up' | 'down') => {
      setResumeData((prev) => {
        const idx = prev.workExperience.findIndex((e) => e.id === id);
        if (idx === -1) return prev;
        const newArr = [...prev.workExperience];
        const swap = direction === 'up' ? idx - 1 : idx + 1;
        if (swap < 0 || swap >= newArr.length) return prev;
        [newArr[idx], newArr[swap]] = [newArr[swap], newArr[idx]];
        return { ...prev, workExperience: newArr };
      });
    },
    [setResumeData]
  );

  // --- Education ---
  const addEducation = useCallback(() => {
    const newEdu: Education = {
      id: generateId('edu'),
      school: '',
      degree: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      gpa: '',
      description: '',
    };
    setResumeData((prev) => ({
      ...prev,
      education: [...prev.education, newEdu],
    }));
  }, [setResumeData]);

  const updateEducation = useCallback(
    (id: string, field: string, value: string | boolean) => {
      setResumeData((prev) => ({
        ...prev,
        education: prev.education.map((edu) =>
          edu.id === id ? { ...edu, [field]: value } : edu
        ),
      }));
    },
    [setResumeData]
  );

  const removeEducation = useCallback(
    (id: string) => {
      setResumeData((prev) => ({
        ...prev,
        education: prev.education.filter((edu) => edu.id !== id),
      }));
    },
    [setResumeData]
  );

  // --- Projects ---
  const addProject = useCallback(() => {
    const newProj: Project = {
      id: generateId('proj'),
      name: '',
      role: '',
      technologies: [],
      link: '',
      githubLink: '',
      liveLink: '',
      description: [''],
    };
    setResumeData((prev) => ({
      ...prev,
      projects: [...prev.projects, newProj],
    }));
  }, [setResumeData]);

  const updateProject = useCallback(
    (id: string, field: string, value: string | string[]) => {
      setResumeData((prev) => ({
        ...prev,
        projects: prev.projects.map((proj) =>
          proj.id === id ? { ...proj, [field]: value } : proj
        ),
      }));
    },
    [setResumeData]
  );

  const removeProject = useCallback(
    (id: string) => {
      setResumeData((prev) => ({
        ...prev,
        projects: prev.projects.filter((proj) => proj.id !== id),
      }));
    },
    [setResumeData]
  );

  // --- Skills, Languages, Certifications ---
  const updateSkills = useCallback(
    (skills: string[]) => {
      setResumeData((prev) => ({ ...prev, skills }));
    },
    [setResumeData]
  );

  const addSkillTag = useCallback(
    (skill: string) => {
      const trimmed = skill.trim();
      if (!trimmed) return;
      setResumeData((prev) => {
        const alreadyExists = prev.skills.some(
          (existing) => existing.trim().toLowerCase() === trimmed.toLowerCase()
        );
        if (alreadyExists) return prev;
        return { ...prev, skills: [...prev.skills, trimmed] };
      });
    },
    [setResumeData]
  );

  const appendBulletToEntry = useCallback(
    (targetType: 'experience' | 'project', entryId: string, bulletText: string) => {
      const trimmed = bulletText.trim();
      if (!trimmed) return;

      if (targetType === 'experience') {
        setResumeData((prev) => ({
          ...prev,
          workExperience: prev.workExperience.map((exp) => {
            if (exp.id !== entryId) return exp;
            const hasOnlyBlank =
              exp.description.length === 1 && exp.description[0].trim() === '';
            return {
              ...exp,
              description: hasOnlyBlank ? [trimmed] : [...exp.description, trimmed],
            };
          }),
        }));
      } else {
        setResumeData((prev) => ({
          ...prev,
          projects: prev.projects.map((proj) => {
            if (proj.id !== entryId) return proj;
            const hasOnlyBlank =
              proj.description.length === 1 && proj.description[0].trim() === '';
            return {
              ...proj,
              description: hasOnlyBlank ? [trimmed] : [...proj.description, trimmed],
            };
          }),
        }));
      }
    },
    [setResumeData]
  );

  const replaceBulletText = useCallback(
    (
      targetType: 'experience' | 'project',
      entryId: string,
      bulletIndex: number,
      newText: string
    ) => {
      const trimmed = newText.trim();
      if (!trimmed) return;

      if (targetType === 'experience') {
        setResumeData((prev) => ({
          ...prev,
          workExperience: prev.workExperience.map((exp) => {
            if (exp.id !== entryId) return exp;
            if (bulletIndex < 0 || bulletIndex >= exp.description.length) return exp;
            const nextDesc = [...exp.description];
            nextDesc[bulletIndex] = trimmed;
            return { ...exp, description: nextDesc };
          }),
        }));
      } else {
        setResumeData((prev) => ({
          ...prev,
          projects: prev.projects.map((proj) => {
            if (proj.id !== entryId) return proj;
            if (bulletIndex < 0 || bulletIndex >= proj.description.length) return proj;
            const nextDesc = [...proj.description];
            nextDesc[bulletIndex] = trimmed;
            return { ...proj, description: nextDesc };
          }),
        }));
      }
    },
    [setResumeData]
  );

  const updateLanguages = useCallback(
    (languages: string[]) => {
      setResumeData((prev) => ({ ...prev, languages }));
    },
    [setResumeData]
  );

  const updateCertifications = useCallback(
    (certifications: string[]) => {
      setResumeData((prev) => ({ ...prev, certifications }));
    },
    [setResumeData]
  );

  // --- Resume Styling ---
  const setTemplate = useCallback(
    (template: TemplateName) => {
      setResumeData((prev) => ({ ...prev, template }));
    },
    [setResumeData]
  );

  const setThemeColor = useCallback(
    (color: string) => {
      setResumeData((prev) => ({ ...prev, themeColor: color }));
    },
    [setResumeData]
  );

  const setFontFamily = useCallback(
    (font: string) => {
      setResumeData((prev) => ({ ...prev, fontFamily: font }));
    },
    [setResumeData]
  );

  const setSpacing = useCallback(
    (spacing: SpacingOption) => {
      setResumeData((prev) => ({ ...prev, spacing }));
    },
    [setResumeData]
  );

  const setShowProfileImage = useCallback(
    (show: boolean) => {
      setResumeData((prev) => ({ ...prev, showProfileImage: show }));
    },
    [setResumeData]
  );

  const updateSectionOrder = useCallback(
    (order: SectionId[]) => {
      setResumeData((prev) => ({ ...prev, sectionOrder: order }));
    },
    [setResumeData]
  );

  const moveSection = useCallback(
    (id: SectionId, direction: 'up' | 'down') => {
      setResumeData((prev) => {
        const order = prev.sectionOrder || DEFAULT_RESUME_DATA.sectionOrder || [];
        const idx = order.indexOf(id);
        if (idx === -1) return prev;
        const newOrder = [...order];
        const swap = direction === 'up' ? idx - 1 : idx + 1;
        if (swap < 0 || swap >= newOrder.length) return prev;
        [newOrder[idx], newOrder[swap]] = [newOrder[swap], newOrder[idx]];
        return { ...prev, sectionOrder: newOrder };
      });
    },
    [setResumeData]
  );

  // --- Data Operations ---
  const loadSampleData = useCallback(() => {
    setResumeData(cloneResumeData(SAMPLE_RESUME_DATA));
  }, [setResumeData]);

  const loadStudentSampleData = useCallback(() => {
    setResumeData(cloneResumeData(STUDENT_SAMPLE_RESUME_DATA));
  }, [setResumeData]);

  const loadBusinessSampleData = useCallback(() => {
    setResumeData(cloneResumeData(BUSINESS_SAMPLE_RESUME_DATA));
  }, [setResumeData]);

  const importParsedResume = useCallback(
    (data: ResumeData) => {
      const normalized = normalizeResumeData({
        ...data,
        spacing: 'compact',
      });
      setResumeData(normalized);
    },
    [setResumeData]
  );

  const resetData = useCallback(() => {
    setStore((prev) => ({
      ...prev,
      versions: prev.versions.map((v) =>
        v.id === prev.activeVersionId
          ? {
              ...v,
              resumeData: cloneResumeData(DEFAULT_RESUME_DATA),
              jobDescription: '',
              selectedPresetId: null,
              updatedAt: new Date().toISOString(),
            }
          : v
      ),
    }));
  }, []);

  const exportJSON = useCallback(() => {
    const blob = new Blob([JSON.stringify(resumeData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const safeVersion = activeVersion.name.replace(/[^a-zA-Z0-9_-]+/g, '_');
    const safeName = resumeData.personalInfo.fullName.replace(/\s+/g, '_') || 'data';
    a.href = url;
    a.download = `resume_${safeName}_${safeVersion}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [resumeData, activeVersion.name]);

  const importJSON = useCallback(
    (file: File) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const parsed = normalizeResumeData(JSON.parse(e.target?.result as string));
          setResumeData(parsed);
        } catch {
          alert('Invalid JSON file. Please select a valid resume data file.');
        }
      };
      reader.readAsText(file);
    },
    [setResumeData]
  );

  return (
    <ResumeContext.Provider
      value={{
        resumeData,
        setResumeData,
        versions: store.versions,
        activeVersion,
        activeVersionId: activeVersion.id,
        jobDescription,
        selectedPresetId,
        setJobDescription,
        selectPresetJobDescription,
        clearJobDescription,
        switchVersion,
        createVersion,
        renameVersion,
        duplicateVersion,
        setBaseVersion,
        deleteVersion,
        updatePersonalInfo,
        updateProfileImage,
        removeProfileImage,
        updateSummary,
        addWorkExperience,
        updateWorkExperience,
        removeWorkExperience,
        moveWorkExperience,
        addEducation,
        updateEducation,
        removeEducation,
        addProject,
        updateProject,
        removeProject,
        updateSkills,
        addSkillTag,
        appendBulletToEntry,
        replaceBulletText,
        updateLanguages,
        updateCertifications,
        setTemplate,
        setThemeColor,
        setFontFamily,
        setSpacing,
        setShowProfileImage,
        updateSectionOrder,
        moveSection,
        loadSampleData,
        loadStudentSampleData,
        loadBusinessSampleData,
        importParsedResume,
        resetData,
        exportJSON,
        importJSON,
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
}

export function useResume() {
  const context = useContext(ResumeContext);
  if (!context) {
    throw new Error('useResume must be used within a ResumeProvider');
  }
  return context;
}
