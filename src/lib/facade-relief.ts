import * as THREE from 'three';

const cache = new Map<number, THREE.CanvasTexture>();
/** Shallow carved plaster: scallops, chevrons or flowing flutes, never panels. */
export function facadeRelief(seed: number): THREE.CanvasTexture | undefined {
  const kind = Math.abs(seed) % 3;
  const existing = cache.get(kind);
  if (existing) return existing;
  if (typeof document === 'undefined') return undefined;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (!ctx) return undefined;
  ctx.fillStyle = '#bdbdbd';
  ctx.fillRect(0, 0, 256, 256);
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#454545';
  for (let row = -1; row < 5; row++) {
    for (let col = -1; col < 5; col++) {
      const x = col * 64, y = row * 64;
      ctx.beginPath();
      if (kind === 0) ctx.arc(x + 32, y + 32, 29, 0, Math.PI);
      else if (kind === 1) { ctx.moveTo(x, y + 12); ctx.lineTo(x + 32, y + 44); ctx.lineTo(x + 64, y + 12); }
      else { ctx.moveTo(x + 16, y); ctx.bezierCurveTo(x - 8, y + 20, x + 40, y + 44, x + 16, y + 64); }
      ctx.stroke();
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(5, 2);
  texture.colorSpace = THREE.NoColorSpace;
  cache.set(kind, texture);
  return texture;
}