// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class CustomerService {

//   customers = [
//     {
//       id: 1,
//       name: 'Akash Dey',
//       email: 'akash@gmail.com',
//       phone: '9876543210',
//       status: 'ACTIVE'
//     },
//     {
//       id: 2,
//       name: 'Ravi Kumar',
//       email: 'ravi@yahoo.com',
//       phone: '9123456789',
//       status: 'INACTIVE'
//     },
//     {
//       id: 3,
//       name: 'Sneha Paul',
//       email: 'sneha@gmail.com',
//       phone: '9988776655',
//       status: 'ACTIVE'
//     }
//   ];

//   getCustomers() {
//     return this.customers;
//   }

//   toggleStatus(customer: any) {
//     customer.status =
//       customer.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
//   }
// }

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {

  private BASE_URL = 'http://localhost:8080/api/customers';

  constructor(private http: HttpClient) {}

  // ADMIN: get all customers from DB
  getCustomers(): Observable<any[]> {
    return this.http.get<any[]>(this.BASE_URL);
  }

  // ADMIN: activate / deactivate customer
  toggleStatus(customerId: number, status: string): Observable<any> {
    return this.http.put(
      `${this.BASE_URL}/${customerId}/status`,
      { status }
    );
  }

  // CUSTOMER: get own profile
  getCustomer(id: number): Observable<any> {
    return this.http.get<any>(`${this.BASE_URL}/${id}`);
  }

  // CUSTOMER: update profile
  updateCustomer(id: number, data: any): Observable<any> {
    return this.http.put(`${this.BASE_URL}/${id}`, data);
  }
}
