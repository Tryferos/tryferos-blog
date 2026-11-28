const maxUint32 = 0xffffffff;

export function randomFraction() {
  const [value = 0] = crypto.getRandomValues(new Uint32Array(1));
  return value / maxUint32;
}
