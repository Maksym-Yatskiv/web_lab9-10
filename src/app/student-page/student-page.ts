import { Component } from '@angular/core';
import { Student } from '../Class/student';
import { Master } from '../Class/master';

@Component({
  selector: 'app-student-page',
  imports: [],
  templateUrl: './student-page.html',
  styleUrl: './student-page.css',
})
export class StudentPage {
  studentResult = '';
  masterResult = '';

  onResult(studentName: string, studentAvgMark: string, masterName: string, masterAvgMark: string, specialty: string, incrScholarship: string): void {
    try {
      if (!studentName || !studentAvgMark) {
        this.studentResult = "Заповніть усі поля для студента";
      } else {
        const student = new Student(studentName, Number(studentAvgMark));
        this.studentResult = `${student.name}: стипендія ${student.getScholarship()} грн`;
      }

      if (!masterName || !masterAvgMark || !specialty || !incrScholarship) {
        this.masterResult = "Заповніть усі поля для магістра";
      } else {
        const master = new Master(masterName, Number(masterAvgMark), specialty);
        const inc = Number(incrScholarship) || 0;
        this.masterResult = `${master.name} (${master.spec}): стипендія ${master.getScholarship(inc)} грн`;
      }

    } catch (error) {
      console.log("Erorr occured");
    }
  }
}
