export const TIMELINE_BADGE_COLORS = {
  education: {
    dark: {
      background: '#22263a',
      foreground: '#c2c9dc',
    },
    light: {
      background: '#eee7eb',
      foreground: '#5f4954',
    },
  },
  work: {
    dark: {
      background: '#2a315e',
      foreground: '#aeb9ff',
    },
    light: {
      background: '#f8dce5',
      foreground: '#9e1944',
    },
  },
} as const;

export const TIMELINE_BADGE_COLOR_PAIRS = [
  TIMELINE_BADGE_COLORS.education.dark,
  TIMELINE_BADGE_COLORS.education.light,
  TIMELINE_BADGE_COLORS.work.dark,
  TIMELINE_BADGE_COLORS.work.light,
] as const;
