import type { Layer, PatternKind, ShapeLayer } from '../types/project';

export type PresetCategory = 'Light' | 'Fashion' | 'Product' | 'Beam' | 'Atmosphere';
export type PresetDefinition = { id: string; name: string; category: PresetCategory; description: string; createLayers: () => Layer[] };

const uid = () => crypto.randomUUID();
const shape = (name: string, color: string, x: number, y: number, width: number, height: number, softness = 0, opacity = 1): ShapeLayer => ({ id: uid(), name, type: 'shape', visible: true, opacity, blendMode: 'add', transform: { x, y, width, height, rotation: 0 }, shape: 'ellipse', color, softness });
const pattern = (name: string, kind: PatternKind, color: string, spacing: number, thickness: number, opacity = 1): Layer => ({ id: uid(), name, type: 'pattern', visible: true, opacity, blendMode: 'screen', transform: { x: 960, y: 540, width: 1920, height: 1080, rotation: 0 }, pattern: kind, color, spacing, thickness });
const light = (id: string, name: string, description: string, color: string, width: number, height: number, softness: number): PresetDefinition => ({ id, name, category: 'Light', description, createLayers: () => [shape(name, color, 960, 540, width, height, softness)] });
const grid = (id: string, name: string, category: PresetCategory, description: string, kind: PatternKind, color: string, spacing: number, thickness: number): PresetDefinition => ({ id, name, category, description, createLayers: () => [pattern(name, kind, color, spacing, thickness)] });

export const bundledPresets: PresetDefinition[] = [
  light('soft-circle', 'Soft Circle', 'A feathered white pool of light.', '#ffffff', 620, 620, 42),
  light('hard-circle', 'Hard Circle', 'A crisp, high-contrast circle.', '#ffffff', 460, 460, 0),
  light('horizontal-strip', 'Horizontal Strip', 'A broad studio reflection strip.', '#ffffff', 1520, 145, 12),
  light('vertical-strip', 'Vertical Strip', 'A narrow vertical light column.', '#ffffff', 175, 870, 18),
  light('window-light', 'Window Light', 'A soft square window source.', '#ffe6bf', 720, 620, 26),
  light('spotlight', 'Spotlight', 'A warm, focused highlight.', '#fff5d4', 340, 340, 55),
  light('narrow-scan', 'Narrow Scan', 'A thin cyan scan line.', '#67e8f9', 1700, 24, 4),
  grid('venetian-blinds', 'Venetian Blinds', 'Fashion', 'Bold horizontal light and shadow.', 'scanlines', '#fff2d6', 78, 25),
  light('eye-band', 'Eye Band', 'A sharp facial light band.', '#ffffff', 1140, 105, 8),
  grid('cyber-grid', 'Cyber Grid', 'Fashion', 'Cyan digital grid projection.', 'grid', '#45dfff', 95, 2),
  grid('y2k-hearts', 'Y2K Hearts', 'Fashion', 'Pink dot texture for Y2K styling.', 'dots', '#ff4fd8', 80, 11),
  grid('butterfly-drift', 'Butterfly Drift', 'Fashion', 'Lavender drifting dot field.', 'dots', '#c4a6ff', 105, 7),
  grid('star-scatter', 'Star Scatter', 'Fashion', 'White sparkle-like light points.', 'dots', '#ffffff', 130, 5),
  grid('pool-reflection', 'Pool Reflection', 'Fashion', 'Cool scanlines for watery texture.', 'scanlines', '#55dfff', 42, 4),
  light('chrome-sweep', 'Chrome Sweep', 'A thin cool reflection for metal.', '#c6f5ff', 1260, 65, 18),
  light('bottle-highlight', 'Bottle Highlight', 'A tall soft specular highlight.', '#fff4df', 120, 820, 28),
  light('rotating-halo', 'Rotating Halo', 'A bright circular product halo.', '#e8f4ff', 500, 500, 68),
  light('scanner-light', 'Scanner Light', 'A saturated red scanner stripe.', '#ff3355', 1550, 32, 5),
  grid('liquid-ripple', 'Liquid Ripple', 'Product', 'Dense blue water-like bands.', 'scanlines', '#67d6ff', 34, 3),
  light('edge-reflection', 'Edge Reflection', 'A precise product edge-light.', '#ffffff', 42, 960, 7),
  grid('beam-fan', 'Beam Fan', 'Beam', 'Bright cyan haze-ready geometry.', 'grid', '#4dffef', 150, 3),
  grid('parallel-lines', 'Parallel Lines', 'Beam', 'Pure white parallel beams.', 'scanlines', '#ffffff', 105, 8),
  grid('laser-cage', 'Laser Cage', 'Beam', 'Electric green line enclosure.', 'grid', '#a8ff36', 62, 2),
  grid('tunnel', 'Tunnel', 'Beam', 'Dense line field for tunnel projections.', 'grid', '#af8cff', 38, 2),
  grid('radar-sweep', 'Radar Sweep', 'Beam', 'Green tactical scan field.', 'grid', '#8dff51', 120, 1),
  grid('spiral-beam', 'Spiral Beam', 'Beam', 'Magenta beam texture.', 'scanlines', '#ff4fd8', 28, 3),
  light('blue-hour', 'Blue Hour', 'A cool blue atmospheric wash.', '#3c7bff', 1800, 1000, 82),
  light('sunset-heat', 'Sunset Heat', 'A warm sunset projection wash.', '#ff693b', 1800, 1000, 82),
  grid('crt-noise', 'CRT Noise', 'Atmosphere', 'Fine monochrome CRT scan texture.', 'scanlines', '#d9eeff', 9, 1),
  grid('digital-rain', 'Digital Rain', 'Atmosphere', 'Vivid green data-grid atmosphere.', 'grid', '#3dff7c', 34, 1),
  light('aurora', 'Aurora', 'Soft cyan aurora field.', '#58ffcf', 1650, 740, 75),
  grid('underwater-caustics', 'Underwater Caustics', 'Atmosphere', 'Bright blue underwater texture.', 'grid', '#38caff', 56, 2)
];
