// import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { OrderService } from '../../services/order';

// @Component({
//   selector: 'app-orders',
//   standalone: true,
//   imports: [CommonModule],
//   templateUrl: './orders.html',
//   styleUrls: ['./orders.css']
// })
// export class OrdersComponent {

//   orders: any[] = [];

//   constructor(private orderService: OrderService) {
//     this.orders = this.orderService.getOrders();
//   }
// }
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderService } from '../../services/order';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './orders.html',
  styleUrls: ['./orders.css']
})
export class OrdersComponent implements OnInit {

  orders: any[] = [];

  // TEMP: hardcoded userId (same as cart)
  userId = 1;

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders() {
    this.orderService.getOrders(this.userId).subscribe({
      next: (res: any) => {
        this.orders = res;
      },
      error: () => {
        alert('Failed to load orders');
      }
    });
  }
}
