import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  products = [
    {
      id: 1,
      name: 'Basmati Rice 1kg',
      category: 'Groceries',
      price: 120,
      quantity: 50
    }
  ];

  getProducts() {
    return this.products;
  }

  addProduct(product: any) {
    product.id = this.products.length + 1;
    this.products.push(product);
  }
}
