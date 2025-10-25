import { Component } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { ArrayTwo } from '../Class/arrayTwo';

@Component({
  selector: 'app-array-two-component',
  standalone: true,
  imports: [DecimalPipe, CommonModule],
  templateUrl: './array-two-component.html',
  styleUrl: './array-two-component.css',
})
export class ArrayTwoComponent {
  matrix: number[][] = [];
  rows = 0;
  columns = 0;

  generate(rowsInput: string, columnsInput: string): void {
    const rows = Number(rowsInput);
    const columns = Number(columnsInput);

    if (!rows || !columns || rows < 1 || columns < 1 || rows > 7 || columns > 7) {
      alert('Введіть дійсні додатні цілі числа не більші за 7 для рядків і стовпців!');
      return;
    }

    this.rows = rows;
    this.columns = columns;

    const array = new ArrayTwo(rows, columns);
    this.matrix = array.arr;
  }
}
