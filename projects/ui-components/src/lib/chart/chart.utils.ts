export const COLOR_PALETTE = [
  { bg: 'rgba(59, 130, 246, 0.2)', border: 'rgb(59, 130, 246)' },
  { bg: 'rgba(34, 197, 94, 0.2)', border: 'rgb(34, 197, 94)' },
  { bg: 'rgba(249, 115, 22, 0.2)', border: 'rgb(249, 115, 22)' },
  { bg: 'rgba(139, 92, 246, 0.2)', border: 'rgb(139, 92, 246)' },
  { bg: 'rgba(236, 72, 153, 0.2)', border: 'rgb(236, 72, 153)' },
  { bg: 'rgba(6, 182, 212, 0.2)', border: 'rgb(6, 182, 212)' },
];

export function readThemeColors() {
  const docStyle = getComputedStyle(document.documentElement);
  return {
    text: docStyle.getPropertyValue('--shk-surface-900') || '#27272a',
    muted: docStyle.getPropertyValue('--shk-surface-500') || '#71717a',
    border: docStyle.getPropertyValue('--shk-surface-200') || '#e4e4e7',
  };
}
