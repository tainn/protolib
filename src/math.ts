/**
 * Sum of an iterable of numbers
 *
 * @example
 * ```ts
 * import { sum } from "protolib";
 *
 * sum([5, 10, 15])
 * ```
 */
export function sum(iterable: Iterable<number>): number {
  let total = 0;

  for (const num of iterable) {
    total += num;
  }

  return total;
}
