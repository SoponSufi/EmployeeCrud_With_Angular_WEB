import { Component } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IEmployee } from '../models/employeeModel';
import { SEmployee } from '../service/semployee';

@Component({
  selector: 'app-employee-data',
  standalone: true,
  imports: [CommonModule, FormsModule, DatePipe],
  templateUrl: './employee-data.html',
  styleUrls: ['./employee-data.css'],
  providers: [DatePipe]
})

// ...existing code...
export class EmployeeDataComponent {

  employees: IEmployee[] = []; // এখানে IEmployee[] হবে
  employee: IEmployee = this.getEmptyEmployee(); // ফর্মের জন্য ডিফল্ট employee
  message: string = ''; // Success/Error message রাখার জন্য

  constructor(private employeeService: SEmployee) {}

  //  ngOnInit() {
  //       this.employeeService.getAll().subscribe((data: IEmployee[]) => {
  //           this.employees = data; // table update করলাম
  //           console.log(this.employees);
  //       });
  //   }

  ngOnInit() {
    this.fetchEmployees();
  }

  fetchEmployees(): void {
    this.employeeService.getAll().subscribe((data: IEmployee[]) => {
      this.employees = data; // table update করলাম
      console.log(this.employees);
    });
  }

  saveEmployee(): void {
    if (this.employee.id) {
      // যদি id থাকে → update
      this.employeeService.update(this.employee).subscribe(() => {
        this.fetchEmployees();
        this.message = 'Employee updated successfully!'; // আপডেট হলে message
          this.resetForm();
        setTimeout(() => this.message = '', 2000); // ২ সেকেন্ড পরে message মুছে যাবে
      
      });
    } else {
      // না থাকলে → create
      this.employeeService.create(this.employee).subscribe(() => {
        this.fetchEmployees();
        this.message = 'Employee added successfully!'; // add হলে message
       this.resetForm();
        setTimeout(() => this.message = '', 2000); // ২ সেকেন্ড পরে message মুছে যাবে
         
      });
    }
  }

  // editEmployee(emp: IEmployee): void {
  //   this.employee = { ...emp }; // form fill করতে clone করছ
  // }

  editEmployee(emp: IEmployee): void {
  // Date ফরম্যাট ঠিক করা হলো
  let formattedDate = emp.joinDate ? emp.joinDate.substring(0, 10) : '';
  this.employee = { ...emp, joinDate: formattedDate };
}

  deleteEmployee(id: number): void {
    this.employeeService.delete(id).subscribe(() => {
      this.fetchEmployees();
     this.message = 'Employee deleted successfully!'; // delete হলে message
      this.resetForm();
      setTimeout(() => this.message = '', 2000); // ২ সেকেন্ড পরে message মুছে যাবে
      
    });
  }

  resetForm(): void {
    this.employee = this.getEmptyEmployee();
  }

  getEmptyEmployee(): IEmployee {
    return {
      id: 0,
      name: '',
      email: '',
      phone: '',
      department: '',
      salary: 0,
      joinDate: ''
    };
  }
}
// ...existing code...
