// import { Component } from '@angular/core';
// import { RouterModule } from '@angular/router';

// @Component({
//   selector: 'app-register',
//   standalone: true,
//   imports: [RouterModule],
//   templateUrl: './register.html',
//   styleUrls: ['./register.css']
// })
// export class RegisterComponent { }
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthApiService } from '../../services/auth-api';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class RegisterComponent {

  user = {
    name: '',
    email: '',
    password: '',
    phone: '',
    address: ''
  };

  constructor(
    private authApi: AuthApiService,
    private router: Router
  ) {}

  register() {
    this.authApi.register(this.user).subscribe({
      next: () => {
        alert('Registration successful. Please login.');
        this.router.navigate(['/login']);
      },
      error: err => {
        alert(err.error?.message || 'Registration failed');
      }
    });
  }
}
