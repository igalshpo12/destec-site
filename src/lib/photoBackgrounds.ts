/**
 * Product photos shot on a flat tinted background (not white), with that background's colour —
 * snapshot of 2026-12-20. A photo panel painted in the same colour makes the photo's own
 * rectangle disappear; white-background photos are blended onto the default panel instead.
 */
const TINTED: Record<string, string> = {
  "8464395.jpg": "#f6f3f8",
  "8464405.jpg": "#f9f9f9",
  "8464421.jpg": "#f5f5f5",
  "8464437.jpg": "#f4f0fd",
  "8464444.jpg": "#f6f6f6",
  "8464449.jpg": "#f5f7f6",
  "8464450.jpg": "#f1f3f3",
  "8464453.jpg": "#f5f5f5",
  "8464457.jpg": "#f3f4f3",
  "8464960.jpg": "#d4d6d5",
  "8464961.jpg": "#d4d5d2",
  "8585131.jpg": "#f0f1f5",
  "8585156.jpg": "#f0f1f5",
  "8585161.jpg": "#f0f1f5",
  "8585168.jpg": "#f0f1f5",
  "8585196.jpg": "#f0f1f5",
  "8585203.jpg": "#f0f1f5",
  "8585227.jpg": "#f0f1f5",
  "8585237.jpg": "#f0f1f3",
  "8585252.jpg": "#f0f1f3",
  "8585274.jpg": "#f0f1f3",
  "8585285.jpg": "#f0f1f5",
  "8585320.jpg": "#f0f1f5",
  "8597418.jpg": "#f1f1f1",
  "8597420.jpg": "#f0f1f5",
  "8597424.jpg": "#f0f1f3",
  "8597428.jpg": "#f0f1f3",
  "8597430.jpg": "#f0f1f5",
  "8597431.jpg": "#f1f1f1",
  "9251339.jpg": "#efefed"
};

export const PHOTO_PANEL = '#f1f2f5';

/** Background colour of the photo itself when it is not white, else null. */
export const photoBackground = (url: string): string | null => TINTED[url.split('/').pop() ?? ''] ?? null;
