import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  categories = [
    { id: 1, name: 'Groceries' },
    { id: 2, name: 'Oil' },
    { id: 3, name: 'Snacks' }
  ];

  getCategories() {
    return this.categories;
  }

  addCategory(name: string) {
    const newCategory = {
      id: this.categories.length + 1,
      name: name
    };
    this.categories.push(newCategory);
  }
}
