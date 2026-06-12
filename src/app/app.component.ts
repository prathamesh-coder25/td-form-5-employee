import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'td-form-5-employee';

  @ViewChild('employeeform') employeeform!: NgForm
  
 onSubmit() {
    if (this.employeeform.invalid) {
      this.employeeform.control.markAllAsTouched();
    } else {
      this.employeeform.reset()
    }
  }

  LeaveArr = ['Casual Leave',
    'Sick Leave',
    'Annual Leave',
    'Unpaid Leave',
    'Maternity Leave',
    'Paternity Leave']
}
