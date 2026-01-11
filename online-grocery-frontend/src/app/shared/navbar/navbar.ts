// import { Component } from '@angular/core';
// import { RouterModule } from '@angular/router';
// import { AuthService } from '../../services/auth';
// import { CommonModule } from '@angular/common';


// @Component({
//   selector: 'app-navbar',
//   standalone: true,
//   imports: [RouterModule, CommonModule],
//   templateUrl: './navbar.html',
//   styleUrls: ['./navbar.css']
// })
// export class NavbarComponent {

//   constructor(public authService: AuthService) {}
// }

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { UserService } from '../../services/user';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class NavbarComponent {

  constructor(public userService: UserService) {}

  logout() {
    this.userService.clearUser();
  }
}
