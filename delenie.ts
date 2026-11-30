export function delenie(a: number, b: number): number | string {
  if (b === 0) return "Делить на ноль нельзя";
  return a / b;
}