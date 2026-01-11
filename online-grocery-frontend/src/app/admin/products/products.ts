// import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { ProductService } from '../../services/product';

// @Component({
//   selector: 'app-products',
//   standalone: true,
//   imports: [CommonModule, FormsModule],
//   templateUrl: './products.html',
//   styleUrls: ['./products.css']
// })
// export class ProductsComponent {

//   products: any[] = [];
//   product: any = {
//     name: '',
//     category: '',
//     price: 0,
//     quantity: 0
//   };

//   constructor(private productService: ProductService) {
//     this.products = this.productService.getProducts();
//   }

//   addProduct() {
//     if (this.product.name && this.product.category) {
//       this.productService.addProduct({ ...this.product });
//       this.product = { name: '', category: '', price: 0, quantity: 0 };
//     }
//   }
// }
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductApiService } from '../../services/product-api';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './products.html',
  styleUrls: ['./products.css']
})
export class ProductsComponent implements OnInit {

  categories: any[] = [];
  products: any[] = [];

  product = {
    name: '',
    price: 0,
    quantity: 0
  };

  selectedCategoryId = '';

  constructor(private productApi: ProductApiService) {}

  ngOnInit(): void {
    this.loadCategories();
    this.loadProducts();
  }

  loadCategories() {
    this.productApi.getCategories().subscribe(res => {
      this.categories = res;
    });
  }

  loadProducts() {
    this.productApi.getProducts().subscribe(res => {
      this.products = res;
    });
  }

  addProduct() {
    if (!this.selectedCategoryId) {
      alert('Select category');
      return;
    }

    this.productApi.addProduct(
      this.product,
      Number(this.selectedCategoryId)
    ).subscribe({
      next: () => {
        alert('Product added');
        this.product = { name: '', price: 0, quantity: 0 };
        this.loadProducts();
      },
      error: err => alert(err.error?.message || 'Error')
    });
  }
}
