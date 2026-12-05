export const edits = ['Darken the ink', 'Shorten the measure', 'Open the leading'] as const;
export const original = [false, false, false];
function luminance(gray: number) {
  const value = gray / 255;
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}
export function proof(fixes: boolean[]) {
  const ink = fixes[0] ? 35 : 158;
  return {
    ink: 'rgb(' + [ink, ink, ink].join(',') + ')',
    contrast: ((luminance(240) + 0.05) / (luminance(ink) + 0.05)).toFixed(2),
    measure: fixes[1] ? 32 : 62,
    leading: fixes[2] ? 1.55 : 1,
  };
}
