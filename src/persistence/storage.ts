import type { Beam5Project } from '../types/project';
const KEY = 'beam5.project.v1';
export const loadProject = (): Beam5Project | null => { try { const raw = localStorage.getItem(KEY); return raw ? JSON.parse(raw) as Beam5Project : null; } catch { return null; } };
export const saveProject = (project: Beam5Project) => localStorage.setItem(KEY, JSON.stringify(project));
