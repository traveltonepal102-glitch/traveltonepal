/**
 * How tall a folded text is: the bottom of its last whole line within `maxHeight`, so the fold never cuts a line in
 * half (the gaps between paragraphs make `lines × line height` land mid-line). `lineBottoms` are the text's line boxes,
 * measured from the top of the text; with none inside `maxHeight` the fold is `maxHeight` itself.
 */
export const foldHeight = (lineBottoms: readonly number[], maxHeight: number): number => {
  const fitting = lineBottoms.filter((bottom) => bottom > 0 && bottom <= maxHeight + 0.5);
  return fitting.length ? Math.max(...fitting) : maxHeight;
};
