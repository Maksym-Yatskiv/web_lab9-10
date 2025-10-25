import { Component } from '@angular/core';
import { ArrayOne } from '../Class/arrayOne';

@Component({
  selector: 'app-array-one-component',
  imports: [],
  templateUrl: './array-one-component.html',
  styleUrl: './array-one-component.css',
})
export class ArrayOneComponent {
  arrayOne?: ArrayOne;
  result?: number;
  resultArray?: string;

  onGenerate(arraySize: string): void {
    this.arrayOne = new ArrayOne(Number(arraySize));
    this.resultArray = this.arrayOne.arr.join(', ');

    this.result = Number(this.arrayOne.sumOddIndexes().toFixed(2));
  }
}
