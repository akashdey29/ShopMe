
// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class CartService {

//   cartItems: any[] = [];

//   addToCart(product: any) {
//     const existing = this.cartItems.find(p => p.id === product.id);

//     if (existing) {
//       existing.quantity++;
//     } else {
//       this.cartItems.push({ ...product, quantity: 1 });
//     }
//   }

//   getCartItems() {
//     return this.cartItems;
//   }

//   increaseQty(id: number) {
//     const item = this.cartItems.find(p => p.id === id);
//     if (item) item.quantity++;
//   }

//   decreaseQty(id: number) {
//     const item = this.cartItems.find(p => p.id === id);
//     if (item && item.quantity > 1) item.quantity--;
//   }

//   removeItem(id: number) {
//     this.cartItems = this.cartItems.filter(p => p.id !== id);
//   }

//   getTotal() {
//     return this.cartItems.reduce(
//       (sum, item) => sum + item.price * item.quantity,
//       0
//     );
//   }

//   clearCart() {
//     this.cartItems = [];
//   }
// }
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  cartItems: any[] = [];

  addToCart(product: any) {

    const existing = this.cartItems.find(
      p => p.productId === product.id
    );

    if (existing) {
      existing.quantity++;
    } else {
      this.cartItems.push({
        productId: product.id,   // 🔥 IMPORTANT
        name: product.name,
        price: product.price,
        quantity: 1
      });
    }
  }

  getCartItems() {
    return this.cartItems;
  }

  increaseQty(productId: number) {
    const item = this.cartItems.find(p => p.productId === productId);
    if (item) item.quantity++;
  }

  decreaseQty(productId: number) {
    const item = this.cartItems.find(p => p.productId === productId);
    if (item && item.quantity > 1) item.quantity--;
  }

  removeItem(productId: number) {
    this.cartItems = this.cartItems.filter(
      p => p.productId !== productId
    );
  }

  getTotal() {
    return this.cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  }

  clearCart() {
    this.cartItems = [];
  }
}
