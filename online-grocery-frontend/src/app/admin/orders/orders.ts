// import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { OrderService } from '../../services/order';

// @Component({
//   selector: 'app-admin-orders',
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
  selector: 'app-admin-orders',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './orders.html',
  styleUrls: ['./orders.css']
})
export class OrdersComponent implements OnInit {

  orders: any[] = [];

  // TEMP: admin viewing orders of customer with id = 1
  customerId = 1;

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders() {
    this.orderService.getOrdersByCustomer(this.customerId).subscribe({
      next: (res: any) => {
        this.orders = res;
      },
      error: () => {
        alert('Failed to load customer orders');
      }
    });
  }
}
