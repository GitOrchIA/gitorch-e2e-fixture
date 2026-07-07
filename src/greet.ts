import { sum } from './math'
export function greet(name: string): string {
  return `hello ${name}, ${sum(1, 1)}`
}
