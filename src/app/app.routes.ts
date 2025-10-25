import { Routes } from '@angular/router';
import { StudentPage } from './student-page/student-page';
import { ArrayOneComponent } from './array-one-component/array-one-component';
import { ArrayTwoComponent } from './array-two-component/array-two-component';

export const routes: Routes = [
  { path: '', redirectTo: 'classes', pathMatch: 'full' },
  { path: "classes", component: StudentPage },
  { path: "array-one", component: ArrayOneComponent},
  { path: "array-two", component: ArrayTwoComponent},
];
