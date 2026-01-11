// import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { CategoryService } from '../../services/category';

// @Component({
//   selector: 'app-categories',
//   standalone: true,
//   imports: [CommonModule, FormsModule],
//   templateUrl: './categories.html',
//   styleUrls: ['./categories.css']
// })
// export class CategoriesComponent {

//   categories: any[] = [];
//   categoryName: string = '';

//   constructor(private categoryService: CategoryService) {
//     this.categories = this.categoryService.getCategories();
//   }

//   addCategory() {
//     if (this.categoryName.trim()) {
//       this.categoryService.addCategory(this.categoryName);
//       this.categoryName = '';
//     }
//   }
// }
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductApiService } from '../../services/product-api';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './categories.html',
  styleUrls: ['./categories.css']
})
export class CategoriesComponent implements OnInit {

  categories: any[] = [];
  categoryName = '';

  constructor(private productApi: ProductApiService) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories() {
    this.productApi.getCategories().subscribe(res => {
      this.categories = res;
    });
  }

  addCategory() {
    if (!this.categoryName) {
      alert('Category name required');
      return;
    }

    this.productApi.addCategory(this.categoryName)
      .subscribe({
        next: () => {
          alert('Category added');
          this.categoryName = '';
          this.loadCategories();
        },
        error: err => alert(err.error?.message || 'Error')
      });
  }
}
