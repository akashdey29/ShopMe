import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  // TEMP: change this manually to 'ADMIN' or 'CUSTOMER'
  private role: 'ADMIN' | 'CUSTOMER' | null = null;

  loginAsAdmin() {
    this.role = 'ADMIN';
  }

  loginAsCustomer() {
    this.role = 'CUSTOMER';
  }

  logout() {
    this.role = null;
  }

  getRole() {
    return this.role;
  }

  isAdmin() {
    return this.role === 'ADMIN';
  }

  isCustomer() {
    return this.role === 'CUSTOMER';
  }
}
