import { Component } from '@angular/core';
import { EmployeeDataComponent } from './employee-data/employee-data';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [EmployeeDataComponent],
    template: `<h1>Welcome</h1>
               <app-employee-data></app-employee-data>`
    // styleUrls: ['./app.component.css']
})
export class AppComponent {}
