export const PROJECT_VERSION = '1.0.0';

export type BlendMode = 'normal' | 'add' | 'screen';
export type PatternKind = 'grid' | 'dots' | 'scanlines';

export type Transform = { x: number; y: number; width: number; height: number; rotation: number };
export type BaseLayer = { id: string; name: string; visible: boolean; opacity: number; blendMode: BlendMode; transform: Transform };
export type ShapeLayer = BaseLayer & { type: 'shape'; shape: 'ellipse' | 'rectangle'; color: string; softness: number };
export type PatternLayer = BaseLayer & { type: 'pattern'; pattern: PatternKind; color: string; spacing: number; thickness: number };
export type Layer = ShapeLayer | PatternLayer;
export type Scene = { id: string; name: string; duration: number; layers: Layer[] };
export type Beam5Project = { id: string; version: typeof PROJECT_VERSION; name: string; updatedAt: string; settings: { width: number; height: number; backgroundColor: string; lowLumenBoostEnabled: boolean }; scenes: Scene[] };
