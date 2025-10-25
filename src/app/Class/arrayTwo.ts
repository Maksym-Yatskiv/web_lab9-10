export class ArrayTwo {
  arr: number[][];

  constructor(public rows: number, public columns: number) {
    this.arr = Array.from({ length: rows }, () => Array(columns).fill(0));
    this.fillArray();
  }

  private fillArray(): void {
    if (this.rows === 0 || this.columns === 0) return;

    for (let j = 0; j < this.columns; j++) {
      this.arr[0][j] = 2 * (j + 1) + 3;
    }

    if (this.rows > 1) {
      for (let j = 0; j < this.columns; j++) {
        this.arr[1][j] = (j + 1) + 3 / (2 + (j + 1));
      }
    }

    for (let i = 2; i < this.rows; i++) {
      for (let j = 0; j < this.columns; j++) {
        this.arr[i][j] = this.arr[i - 1][j] + this.arr[i - 2][j];
      }
    }
  }
}
