
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth';
import { AuthApiService } from '../../services/auth-api';
import { UserService } from '../../services/user';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterModule, FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {

  email = '';
  password = '';

  constructor(
    private authService: AuthService,
    private authApi: AuthApiService,
    private userService: UserService,
    private router: Router
  ) {}

  login() {
    if (!this.email || !this.password) {
      alert('Email and password are required');
      return;
    }

    this.authApi.login({
      email: this.email,
      password: this.password
    }).subscribe({
      next: (res: any) => {

        // 🔥 STORE LOGGED-IN USER (PERSISTENT)
        this.userService.setUser(res);

        // OPTIONAL: keep AuthService if you already use it elsewhere
        if (res.role === 'ADMIN') {
          this.authService.loginAsAdmin();
          this.router.navigate(['/admin']);
        } else if (res.role === 'CUSTOMER') {
          this.authService.loginAsCustomer();
          this.router.navigate(['/customer']);
        }

      },
      error: () => {
        alert('Invalid email or password');
      }
    });
  }
}
