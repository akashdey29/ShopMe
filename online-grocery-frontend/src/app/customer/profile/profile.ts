// import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { UserService } from '../../services/user';

// @Component({
//   selector: 'app-profile',
//   standalone: true,
//   imports: [CommonModule, FormsModule],
//   templateUrl: './profile.html',
//   styleUrls: ['./profile.css']
// })
// export class ProfileComponent {

//   user: any;

//   constructor(private userService: UserService) {
//     this.user = { ...this.userService.getUser() };
//   }

//   updateProfile() {
//     this.userService.updateUser(this.user);
//     alert('Profile updated successfully');
//   }
// }
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user';
import { CustomerService } from '../../services/customer';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.html',
  styleUrls: ['./profile.css']
})
export class ProfileComponent implements OnInit {

  user: any;
  userId!: number;

  constructor(
    private userService: UserService,
    private customerService: CustomerService
  ) {}

  ngOnInit(): void {
    // Logged-in user from login response
    this.user = { ...this.userService.getUser() };
    this.userId = this.user.id;
  }

  updateProfile() {
    this.customerService.updateCustomer(this.userId, {
      name: this.user.name,
      phone: this.user.phone,
      address: this.user.address
    }).subscribe({
      next: () => {
        // update local user also
        this.userService.setUser(this.user);
        alert('Profile updated successfully');
      },
      error: err => {
        console.error(err);
        alert('Failed to update profile');
      }
    });
  }
}
