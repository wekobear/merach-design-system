/** Round only the documentation readout. Keep fractional layout values in the component. */
export function measuredPx(value: string) {
  const pixels = Number.parseFloat(value);
  return Number.isFinite(pixels) ? `${Math.round(pixels)}px` : '—';
}

export function measuredSize(element: HTMLElement) {
  const { width, height } = element.getBoundingClientRect();
  return `${Math.round(width)} × ${Math.round(height)} px`;
}
