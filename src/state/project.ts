import { PROJECT_VERSION, type Beam5Project, type Layer, type PatternLayer, type ShapeLayer } from '../types/project';

const id = () => crypto.randomUUID();

export const createProject = (): Beam5Project => ({
  id: id(), version: PROJECT_VERSION, name: 'Untitled Projection', updatedAt: new Date().toISOString(),
  settings: { width: 1920, height: 1080, backgroundColor: '#000000', lowLumenBoostEnabled: true },
  scenes: [{ id: id(), name: 'Scene 01', duration: 12, layers: [
    { id: id(), name: 'Soft Circle', type: 'shape', visible: true, opacity: 1, blendMode: 'add', transform: { x: 960, y: 540, width: 500, height: 500, rotation: 0 }, shape: 'ellipse', color: '#ffffff', softness: 28 },
    { id: id(), name: 'Fine Grid', type: 'pattern', visible: true, opacity: 0.36, blendMode: 'screen', transform: { x: 0, y: 0, width: 1920, height: 1080, rotation: 0 }, pattern: 'grid', color: '#57d7ff', spacing: 72, thickness: 1 }
  ] }]
});

export const createShape = (): ShapeLayer => ({ id: id(), name: 'Light Shape', type: 'shape', visible: true, opacity: 1, blendMode: 'add', transform: { x: 960, y: 540, width: 360, height: 360, rotation: 0 }, shape: 'ellipse', color: '#ff4fd8', softness: 20 });
export const createPattern = (): PatternLayer => ({ id: id(), name: 'Dot Pattern', type: 'pattern', visible: true, opacity: .75, blendMode: 'screen', transform: { x: 0, y: 0, width: 1920, height: 1080, rotation: 0 }, pattern: 'dots', color: '#ffffff', spacing: 52, thickness: 3 });
export const updateLayer = (project: Beam5Project, layerId: string, changes: Partial<Layer>): Beam5Project => ({ ...project, updatedAt: new Date().toISOString(), scenes: project.scenes.map(scene => ({ ...scene, layers: scene.layers.map(layer => layer.id === layerId ? { ...layer, ...changes } as Layer : layer) })) });
