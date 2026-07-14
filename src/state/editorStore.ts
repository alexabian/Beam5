import { create } from 'zustand';
import { loadProject, saveProject } from '../persistence/storage';
import { createPattern, createProject, createShape, updateLayer } from './project';
import type { Beam5Project, Layer } from '../types/project';
import type { PresetDefinition } from '../presets/bundled';

type EditorState = { project: Beam5Project; history: Beam5Project[]; redoStack: Beam5Project[]; selectedLayerId: string | null; isPlaying: boolean; blackout: boolean; selectLayer: (id: string | null) => void; addShape: () => void; addPattern: () => void; applyPreset: (preset: PresetDefinition) => void; patchLayer: (id: string, changes: Partial<Layer>) => void; deleteLayer: (id: string) => void; toggleLayerVisibility: (id: string) => void; toggleLowLumen: () => void; undo: () => void; redo: () => void; togglePlay: () => void; toggleBlackout: () => void; save: () => void };
const initial = loadProject() ?? createProject();
export const useEditorStore = create<EditorState>((set, get) => ({
  project: initial, history: [], redoStack: [], selectedLayerId: initial.scenes[0]?.layers[0]?.id ?? null, isPlaying: true, blackout: false,
  selectLayer: selectedLayerId => set({ selectedLayerId }),
  addShape: () => { const layer = createShape(); set(state => ({ history: [...state.history.slice(-39), state.project], redoStack: [], project: { ...state.project, scenes: state.project.scenes.map((s, i) => i ? s : { ...s, layers: [...s.layers, layer] }) }, selectedLayerId: layer.id })); },
  addPattern: () => { const layer = createPattern(); set(state => ({ history: [...state.history.slice(-39), state.project], redoStack: [], project: { ...state.project, scenes: state.project.scenes.map((s, i) => i ? s : { ...s, layers: [...s.layers, layer] }) }, selectedLayerId: layer.id })); },
  applyPreset: preset => { const layers = preset.createLayers(); set(state => ({ history: [...state.history.slice(-39), state.project], redoStack: [], project: { ...state.project, name: `${preset.name} · Beam5`, updatedAt: new Date().toISOString(), scenes: state.project.scenes.map((s, i) => i ? s : { ...s, name: preset.name, layers }) }, selectedLayerId: layers[0]?.id ?? null })); },
  patchLayer: (id, changes) => set(state => ({ history: [...state.history.slice(-39), state.project], redoStack: [], project: updateLayer(state.project, id, changes) })),
  deleteLayer: id => set(state => { const layers = state.project.scenes[0]?.layers.filter(layer => layer.id !== id) ?? []; return { history: [...state.history.slice(-39), state.project], redoStack: [], project: { ...state.project, scenes: state.project.scenes.map((scene, index) => index ? scene : { ...scene, layers }) }, selectedLayerId: layers[0]?.id ?? null }; }),
  toggleLayerVisibility: id => set(state => ({ history: [...state.history.slice(-39), state.project], redoStack: [], project: updateLayer(state.project, id, { visible: !(state.project.scenes[0]?.layers.find(layer => layer.id === id)?.visible ?? true) }) })),
  toggleLowLumen: () => set(state => ({ history: [...state.history.slice(-39), state.project], redoStack: [], project: { ...state.project, settings: { ...state.project.settings, lowLumenBoostEnabled: !state.project.settings.lowLumenBoostEnabled } } })),
  undo: () => set(state => { const previous = state.history.at(-1); return previous ? { project: previous, history: state.history.slice(0, -1), redoStack: [...state.redoStack, state.project], selectedLayerId: previous.scenes[0]?.layers[0]?.id ?? null } : state; }),
  redo: () => set(state => { const next = state.redoStack.at(-1); return next ? { project: next, history: [...state.history, state.project], redoStack: state.redoStack.slice(0, -1), selectedLayerId: next.scenes[0]?.layers[0]?.id ?? null } : state; }),
  togglePlay: () => set(state => ({ isPlaying: !state.isPlaying })), toggleBlackout: () => set(state => ({ blackout: !state.blackout })), save: () => saveProject(get().project)
}));
