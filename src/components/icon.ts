/** Shared lucide settings: 1.5px strokes at every icon size, as drawn in Figma. */
export function iconProps(size: number) {
  return { size, strokeWidth: 1.5, absoluteStrokeWidth: true, 'aria-hidden': true } as const;
}
