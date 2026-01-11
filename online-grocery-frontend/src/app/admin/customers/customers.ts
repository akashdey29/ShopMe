
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CustomerService } from '../../services/customer';
import { Router } from '@angular/router';

@Component({
  selector: 'app-customers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './customers.html',
  styleUrls: ['./customers.css']
})
export class CustomersComponent implements OnInit {

  customers: any[] = [];
  filteredCustomers: any[] = [];
  searchText: string = '';

  constructor(
    private customerService: CustomerService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadCustomers();
  }

  loadCustomers() {
    this.customerService.getCustomers().subscribe({
      next: (res) => {
        this.customers = res;
        this.filteredCustomers = res;
      },
      error: (err) => console.error(err)
    });
  }

  toggleStatus(customer: any) {
    const newStatus =
      customer.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';

    this.customerService
      .toggleStatus(customer.id, newStatus)
      .subscribe(() => this.loadCustomers());
  }

  ngDoCheck() {
    this.filteredCustomers = this.customers.filter(c =>
      c.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
      c.email.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  viewOrders(customer: any) {
    this.router.navigate(['/admin/orders'], {
      queryParams: { customerId: customer.id }
    });
  }
}
