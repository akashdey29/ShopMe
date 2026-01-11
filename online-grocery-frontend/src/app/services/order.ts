

// // import { Injectable } from '@angular/core';
// // import { HttpClient } from '@angular/common/http';

// // @Injectable({
// //   providedIn: 'root'
// // })
// // export class OrderService {

// //   private BASE_URL = 'http://localhost:8080/api/orders';

// //   constructor(private http: HttpClient) {}

// //   placeOrder(userId: number, order: any) {
// //     return this.http.post(
// //       `${this.BASE_URL}/${userId}`,
// //       order
// //     );
// //   }
// // }
// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';

// @Injectable({
//   providedIn: 'root'
// })
// export class OrderService {

//   private BASE_URL = 'http://localhost:8080/api/orders';

//   constructor(private http: HttpClient) {}

//   // CUSTOMER: Place order
//   placeOrder(userId: number, order: any) {
//     return this.http.post(
//       `${this.BASE_URL}/${userId}`,
//       order
//     );
//   }

//   // CUSTOMER: Get own orders
//   getOrders(userId: number) {
//     return this.http.get(
//       `${this.BASE_URL}/user/${userId}`
//     );
//   }

//   // ADMIN: Get customer orders
//   getOrdersByCustomer(userId: number) {
//     return this.http.get(
//       `${this.BASE_URL}/admin/${userId}?adminEmail=admin@gmail.com`
//     );
//   }
  
// }

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  private BASE_URL = 'http://localhost:8080/api/orders';

  constructor(private http: HttpClient) {}

  // CUSTOMER: Place order
  placeOrder(userId: number, order: any): Observable<any> {
    return this.http.post<any>(
      `${this.BASE_URL}/${userId}`,
      order
    );
  }

  // CUSTOMER: Get own orders
  getOrders(userId: number): Observable<any[]> {
    return this.http.get<any[]>(
      `${this.BASE_URL}/user/${userId}`
    );
  }

  // ADMIN: Get customer orders (FIXED)
  getOrdersByCustomer(userId: number): Observable<any[]> {
    return this.http.get<any[]>(
      `${this.BASE_URL}/admin/${userId}`
    );
  }
}
