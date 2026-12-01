export const ERROR_SENTINEL = -999;

function toFinite(v: unknown): number | null {
  if (v === null || v === undefined || v === '') return null;
  const n = typeof v === 'number' ? v : Number(v);
  return Number.isFinite(n) ? n : null;
}

export function isSentinelError(v: unknown): boolean {
  const n = toFinite(v);
  return n !== null && n <= ERROR_SENTINEL + 1;
}

export function isValidTemp(v: unknown): boolean {
  const n = toFinite(v);
  return n !== null && n >= -40 && n <= 85;
}

export function isValidHum(v: unknown): boolean {
  const n = toFinite(v);
  return n !== null && n >= 0 && n <= 100;
}

export function isValidCloud(v: unknown): boolean {
  const n = toFinite(v);
  return n !== null && n >= 0 && n <= 1;
}

export function isValidRssi(v: unknown): boolean {
  const n = toFinite(v);
  return n !== null && n >= -120 && n <= -1;
}

export function isValidPanelV(v: unknown): boolean {
  const n = toFinite(v);
  return n !== null && n >= 0 && n <= 60;
}

export function isValidPanelI(v: unknown): boolean {
  const n = toFinite(v);
  return n !== null && n >= -10 && n <= 10;
}

export function isValidPanelW(v: unknown): boolean {
  const n = toFinite(v);
  return n !== null && n >= 0 && n <= 300;
}

export function isValidBatV(v: unknown): boolean {
  const n = toFinite(v);
  return n !== null && n > 0 && n <= 16;
}

export function isValidBatI(v: unknown): boolean {
  const n = toFinite(v);
  return n !== null && n >= -10 && n <= 10;
}

export function isValidBatW(v: unknown): boolean {
  const n = toFinite(v);
  return n !== null && n >= -100 && n <= 100;
}

export function isValidPwm(v: unknown): boolean {
  const n = toFinite(v);
  return n !== null && n >= 0 && n <= 1;
}

export function sanitizeNumber(v: unknown, validator: (val: unknown) => boolean): number | null {
  if (!validator(v)) return null;
  return Number(v);
}
