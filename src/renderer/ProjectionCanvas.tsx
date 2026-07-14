import { useEffect, useRef } from 'react';
import type { Layer } from '../types/project';

type Props = { width: number; height: number; background: string; layers: Layer[]; blackout: boolean; lowLumen?: boolean; selectedId?: string | null };
const blend: Record<Layer['blendMode'], GlobalCompositeOperation> = { normal: 'source-over', add: 'lighter', screen: 'screen' };

export function ProjectionCanvas({ width, height, background, layers, blackout, lowLumen = false, selectedId }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return;
    const ctx = canvas.getContext('2d'); if (!ctx) return;
    canvas.width = width; canvas.height = height;
    ctx.fillStyle = blackout || lowLumen ? '#000000' : background; ctx.fillRect(0, 0, width, height);
    if (blackout) return;
    for (const layer of layers) {
      if (!layer.visible) continue;
      ctx.save(); ctx.globalAlpha = lowLumen ? Math.max(layer.opacity, 0.82) : layer.opacity; ctx.globalCompositeOperation = blend[layer.blendMode];
      const t = layer.transform; ctx.translate(t.x, t.y); ctx.rotate(t.rotation * Math.PI / 180);
      if (layer.type === 'shape') {
        if (layer.softness) { const g = ctx.createRadialGradient(0, 0, Math.max(1, Math.min(t.width, t.height) * (0.5 - layer.softness / 200)), 0, 0, Math.max(t.width, t.height) / 2); g.addColorStop(0, layer.color); g.addColorStop(1, 'transparent'); ctx.fillStyle = g; }
        else ctx.fillStyle = layer.color;
        if (layer.shape === 'ellipse') { ctx.beginPath(); ctx.ellipse(0, 0, t.width / 2, t.height / 2, 0, 0, Math.PI * 2); ctx.fill(); } else ctx.fillRect(-t.width / 2, -t.height / 2, t.width, t.height);
      } else {
        ctx.strokeStyle = layer.color; ctx.fillStyle = layer.color; ctx.lineWidth = lowLumen ? Math.max(layer.thickness, 2) : layer.thickness;
        const startX = -t.width / 2, startY = -t.height / 2;
        const spacing = lowLumen ? Math.max(layer.spacing, 42) : layer.spacing;
        if (layer.pattern === 'grid') for (let x = startX; x <= t.width / 2; x += spacing) { ctx.beginPath(); ctx.moveTo(x, startY); ctx.lineTo(x, t.height / 2); ctx.stroke(); } else if (layer.pattern === 'dots') for (let x = startX; x <= t.width / 2; x += spacing) for (let y = startY; y <= t.height / 2; y += spacing) { ctx.beginPath(); ctx.arc(x, y, Math.max(layer.thickness, lowLumen ? 3 : 1), 0, Math.PI * 2); ctx.fill(); } else for (let y = startY; y <= t.height / 2; y += spacing) { ctx.beginPath(); ctx.moveTo(startX, y); ctx.lineTo(t.width / 2, y); ctx.stroke(); }
      }
      ctx.restore();
    }
    const selected = layers.find(l => l.id === selectedId);
    if (selected) { const t = selected.transform; ctx.save(); ctx.strokeStyle = '#67e8f9'; ctx.lineWidth = 3; ctx.setLineDash([10, 8]); ctx.translate(t.x, t.y); ctx.rotate(t.rotation * Math.PI / 180); ctx.strokeRect(-t.width / 2, -t.height / 2, t.width, t.height); ctx.restore(); }
  }, [width, height, background, layers, blackout, selectedId]);
  return <canvas className="projection-canvas" ref={canvasRef} aria-label="Live projection preview" />;
}
