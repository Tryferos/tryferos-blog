export function vibrate(pattern: number | number[]) {
  const canVibrate = 'vibrate' in navigator;
  if (canVibrate) navigator.vibrate(pattern);
}
