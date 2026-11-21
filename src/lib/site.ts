export const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const href = (path: string) => `${base}${path}`;
export const STANDING_GLYPH: Record<string, string> = {
  open: '○',
  'partly-resolved': '◐',
  resolved: '●',
  'disputed-as-problem': '◇',
};
export const TREND_GLYPH: Record<string, string> = { growing: '↗', stable: '→', shrinking: '↘' };
