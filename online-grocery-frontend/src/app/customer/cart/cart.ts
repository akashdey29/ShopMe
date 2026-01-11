
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart';
import { OrderService } from '../../services/order';
import { UserService } from '../../services/user';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cart.html',
  styleUrls: ['./cart.css']
})
export class CartComponent implements OnInit {

  cartItems: any[] = [];
  totalAmount = 0;
  paymentMethod = '';

  constructor(
    private cartService: CartService,
    private orderService: OrderService,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    this.cartItems = this.cartService.getCartItems();
    this.calculateTotal();
  }

  calculateTotal() {
    this.totalAmount = this.cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  }

  placeOrder() {

    if (!this.paymentMethod) {
      alert('Please select payment method');
      return;
    }

    if (this.cartItems.length === 0) {
      alert('Cart is empty');
      return;
    }

    const user = this.userService.getUser();
    if (!user) {
      alert('User not logged in');
      return;
    }

    // ✅ CORRECT BACKEND PAYLOAD
    const orderPayload = {
      paymentMethod: this.paymentMethod,
      items: this.cartItems.map(item => ({
        product: { id: item.productId }, // 🔥 FIXED
        quantity: item.quantity
      }))
    };

    this.orderService.placeOrder(user.id, orderPayload).subscribe({
      next: () => {
        alert('Order placed successfully');
        this.cartService.clearCart();
        this.cartItems = [];
        this.totalAmount = 0;
        this.paymentMethod = '';
      },
      error: () => {
        alert('Failed to place order');
      }
    });
  }
}
