export const THEME_PRESETS = [
  { id: 'default', label: 'Ubuntu Orange', swatch: 'oklch(0.61 0.18 35)' },
  { id: 'cyan', label: 'Cyan / Sky', swatch: 'oklch(0.58 0.16 230)' },
  { id: 'green', label: 'Green', swatch: 'oklch(0.55 0.16 150)' },
  { id: 'red', label: 'Red', swatch: 'oklch(0.55 0.22 25)' },
  { id: 'black', label: 'Black', swatch: 'oklch(0.25 0 0)' },
  { id: 'white', label: 'White', swatch: 'oklch(0.7 0 0)' },
  { id: 'violet', label: 'Violet', swatch: 'oklch(0.5 0.2 300)' },
  { id: 'yellow', label: 'Yellow', swatch: 'oklch(0.72 0.17 80)' },
  { id: 'gray', label: 'Gray', swatch: 'oklch(0.5 0.01 260)' },
  { id: 'rose', label: 'Rose', swatch: 'oklch(0.62 0.19 10)' },
  { id: 'indigo', label: 'Indigo', swatch: 'oklch(0.56 0.17 275)' },
  { id: 'teal', label: 'Teal', swatch: 'oklch(0.6 0.14 195)' },
  { id: 'emerald', label: 'Emerald', swatch: 'oklch(0.58 0.16 165)' },
  { id: 'amber', label: 'Amber', swatch: 'oklch(0.76 0.18 75)' },
  { id: 'fuchsia', label: 'Fuchsia', swatch: 'oklch(0.63 0.22 330)' },
  { id: 'lime', label: 'Lime', swatch: 'oklch(0.78 0.17 135)' },
] as const;

export type ThemeId = (typeof THEME_PRESETS)[number]['id'];
