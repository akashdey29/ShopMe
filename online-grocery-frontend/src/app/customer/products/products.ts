// // import { Component } from '@angular/core';
// // import { CommonModule } from '@angular/common';
// // import { FormsModule } from '@angular/forms';
// // import { ProductService } from '../../services/product';
// // import { CategoryService } from '../../services/category';
// // import { CartService } from '../../services/cart';

// // @Component({
// //   selector: 'app-customer-products',
// //   standalone: true,
// //   imports: [CommonModule, FormsModule],
// //   templateUrl: './products.html',
// //   styleUrls: ['./products.css']
// // })
// // export class ProductsComponent {

// //   products: any[] = [];
// //   filteredProducts: any[] = [];
// //   categories: any[] = [];

// //   searchText = '';
// //   selectedCategory = '';

// //   constructor(
// //     private productService: ProductService,
// //     private categoryService: CategoryService,
// //     private cartService: CartService
// //   ) {
// //     this.products = this.productService.getProducts();
// //     this.categories = this.categoryService.getCategories();
// //     this.filteredProducts = this.products;
// //   }

// //   ngDoCheck() {
// //     this.filteredProducts = this.products.filter(p =>
// //       p.name.toLowerCase().includes(this.searchText.toLowerCase()) &&
// //       (this.selectedCategory === '' || p.category === this.selectedCategory)
// //     );
// //   }

// //   addToCart(product: any) {
// //     this.cartService.addToCart(product);
// //     alert('Added to cart');
// //   }
// // }
// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { ProductApiService } from '../../services/product-api';

// @Component({
//   selector: 'app-products',
//   standalone: true,
//   imports: [CommonModule, FormsModule],
//   templateUrl: './products.html',
//   styleUrls: ['./products.css']
// })
// export class ProductsComponent implements OnInit {

//   products: any[] = [];
//   categories: any[] = [];
//   searchText = '';
//   selectedCategory = '';

//   constructor(private productApi: ProductApiService) {}

//   ngOnInit(): void {
//     this.loadCategories();
//     this.loadProducts();
//   }

//   loadCategories() {
//     this.productApi.getCategories().subscribe(res => {
//       this.categories = res;
//     });
//   }

//   loadProducts() {
//     this.productApi.getProducts().subscribe(res => {
//       this.products = res;
//     });
//   }

//   searchByName() {
//     if (!this.searchText) {
//       this.loadProducts();
//       return;
//     }

//     this.productApi.searchProductsByName(this.searchText)
//       .subscribe(res => this.products = res);
//   }

//   filterByCategory() {
//     if (!this.selectedCategory) {
//       this.loadProducts();
//       return;
//     }

//     this.productApi.filterProductsByCategory(this.selectedCategory)
//       .subscribe(res => this.products = res);
//   }
// }
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductApiService } from '../../services/product-api';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './products.html',
  styleUrls: ['./products.css']
})
export class ProductsComponent implements OnInit {

  products: any[] = [];
  categories: any[] = [];
  searchText = '';
  selectedCategory = '';

  constructor(
    private productApi: ProductApiService,
    private cartService: CartService   // ✅ ADDED
  ) {}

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

  searchByName() {
    if (!this.searchText) {
      this.loadProducts();
      return;
    }

    this.productApi
      .searchProductsByName(this.searchText)
      .subscribe(res => this.products = res);
  }

  filterByCategory() {
    if (!this.selectedCategory) {
      this.loadProducts();
      return;
    }

    this.productApi
      .filterProductsByCategory(this.selectedCategory)
      .subscribe(res => this.products = res);
  }

  // ✅ THIS WAS MISSING
  addToCart(product: any) {
    this.cartService.addToCart(product);
    alert('Added to cart');
  }
}
