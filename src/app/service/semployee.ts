import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http'; // HttpClient ইম্পোর্ট
import { Observable } from 'rxjs'; // Observable ইম্পোর্ট
import { IEmployee } from '../models/employeeModel'; // IEmployee ইম্পোর্ট

@Injectable({
  providedIn: 'root'
})
export class SEmployee {

  private apiUrl = 'https://localhost:7138/api/Employee'; // তোমার API URL

  constructor(private http: HttpClient) { }

  // সব এমপ্লয়ি লোড করার জন্য
  getAll(): Observable<IEmployee[]> {
    return this.http.get<IEmployee[]>(this.apiUrl);
  }

  // নতুন এমপ্লয়ি যোগ করার জন্য
  create(emp: IEmployee): Observable<IEmployee> {
    return this.http.post<IEmployee>(this.apiUrl, emp);
  }

  // এমপ্লয়ি আপডেট করার জন্য
  update(emp: IEmployee): Observable<IEmployee> {
    return this.http.put<IEmployee>(`${this.apiUrl}/${emp.id}`, emp);
  }

  // এমপ্লয়ি ডিলিট করার জন্য
  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}