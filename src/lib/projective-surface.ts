export type SurfaceQuad = readonly [
  readonly [number, number], readonly [number, number],
  readonly [number, number], readonly [number, number],
];

// Map a flat artwork rectangle to four points in the source photograph.
// These coordinates are inside a fixed SVG viewBox, so the whole composition
// scales responsively without client-side measurement or JavaScript.
export function projectiveSurface(width: number, height: number, quad: SurfaceQuad): string {
  const [[x0,y0],[x1,y1],[x2,y2],[x3,y3]] = quad;
  const dx1=x1-x2, dx2=x3-x2, dx3=x0-x1+x2-x3;
  const dy1=y1-y2, dy2=y3-y2, dy3=y0-y1+y2-y3;
  const denominator=dx1*dy2-dx2*dy1;
  const g=dx3 === 0 && dy3 === 0 ? 0 : (dx3*dy2-dx2*dy3)/denominator;
  const h=dx3 === 0 && dy3 === 0 ? 0 : (dx1*dy3-dx3*dy1)/denominator;
  const a=x1-x0+g*x1, b=x3-x0+h*x3;
  const d=y1-y0+g*y1, e=y3-y0+h*y3;
  return `matrix3d(${a/width},${d/width},0,${g/width},${b/height},${e/height},0,${h/height},0,0,1,0,${x0},${y0},0,1)`;
}
