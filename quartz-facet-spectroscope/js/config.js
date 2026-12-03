export const W = 960, H = 600;
export const COLORS = {
  red: '#ff7188', amber: '#ffc36b', cyan: '#75eaff',
  violet: '#b8a0ff', white: '#f5f3ff', muted: '#a8b7d0'
};
export const BAND_ORDER = ['red', 'amber', 'cyan'];
export const PHASE_MS = 5200;
export const LEVELS = [
  { name: 'FIRST REFRACTION', locks: [
    { x: 790, y: 190, band: 'red', a: 28, b: -18 },
    { x: 790, y: 390, band: 'amber', a: -24, b: 32 },
    { x: 510, y: 490, band: 'cyan', a: 12, b: 42 }
  ], hazards: 0, time: 120 },
  { name: 'SHATTERED RESONANCE', locks: [
    { x: 790, y: 170, band: 'cyan', a: 36, b: -28 },
    { x: 790, y: 390, band: 'red', a: -38, b: 18 },
    { x: 500, y: 490, band: 'amber', a: 22, b: 48 },
    { x: 240, y: 170, band: 'cyan', a: -12, b: -42 }
  ], hazards: 4, time: 105 }
];
export const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
export const normAngle = n => ((n + 180) % 360 + 360) % 360 - 180;
export const angleDiff = (a, b) => Math.abs(normAngle(a - b));
