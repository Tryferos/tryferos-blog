export const membranePluckSlots = 8;
export const membraneMaxDpr = 2;
export const membraneFoldShading = 0.35;
export const tapComboWindowMilliseconds = 1500;
export const tapComboCursorGap = 12;

export const membranePhases = {
  starting: 'starting',
  running: 'running',
  disposed: 'disposed',
} as const;

export const membraneEvents = { ready: 'ready', dispose: 'dispose' } as const;
