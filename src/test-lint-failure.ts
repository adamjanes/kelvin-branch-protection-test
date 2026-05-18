// Deliberate lint failure for KEL-139 branch protection test
// eslint rule: @typescript-eslint/no-explicit-any
export function badFunction(value: any): any {
  return value;
}
