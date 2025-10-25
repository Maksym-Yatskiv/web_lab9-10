export class ArrayOne {
  arr: number[];

  constructor(size: number = 20) {
    if (size >= 20 || size < 0)
      size = 20;

    this.arr = Array.from({ length: size }, () =>
      Number((100 + Math.random() * 100).toFixed(2))
    );
  }

  sumOddIndexes(): number {
    return this.arr
    .filter((_, i) => i % 2 == 0)
    .reduce((sum, el) => sum + el, 0);
  }
}
