export const PRINTER = {
  model: 'TSC TTP-244 Pro',
  dpi: 203,
  dotsPerMM: 8,
  speed: 3,
  density: 8,
};

// Vertical gap is intentionally null until physically measured for each roll.
export const TEMPLATES = {
  small: {
    id: 'small',
    name: '50 × 50 mm — two columns',
    mediaWidth: 102,
    labelWidth: 50,
    labelHeight: 50,
    columns: 2,
    horizontalGap: 2,
    secondLabelX: 52,
    verticalGap: null,
  },
  medium: {
    id: 'medium',
    name: '100 × 70 mm — one column',
    mediaWidth: 100,
    labelWidth: 100,
    labelHeight: 70,
    columns: 1,
    verticalGap: null,
  },
  large: {
    id: 'large',
    name: '100 × 150 mm — one column',
    mediaWidth: 100,
    labelWidth: 100,
    labelHeight: 150,
    columns: 1,
    verticalGap: null,
  },
};

export const mmToDots = (mm) => Math.round(mm * PRINTER.dotsPerMM);
