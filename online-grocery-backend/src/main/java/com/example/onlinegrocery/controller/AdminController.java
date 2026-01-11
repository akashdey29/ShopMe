package com.example.onlinegrocery.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.onlinegrocery.model.User;
import com.example.onlinegrocery.service.AdminService;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:4200")
public class AdminController {

    private final AdminService adminService;

    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }

    // Simple admin check
    private void checkAdmin(String adminEmail) {
        if (!"admin@gmail.com".equals(adminEmail)) {
            throw new RuntimeException("Unauthorized access");
        }
    }

    // 1️⃣ View all customers
    @GetMapping("/customers")
    public List<User> getAllCustomers(
            @RequestParam String adminEmail) {

        checkAdmin(adminEmail);
        return adminService.getAllCustomers();
    }

    // 2️⃣ Activate / Deactivate customer
    @PutMapping("/customers/{id}/status")
    public User toggleCustomerStatus(
            @PathVariable Long id,
            @RequestParam String adminEmail) {

        checkAdmin(adminEmail);
        return adminService.updateCustomerStatus(id);
    }

    // 3️⃣ Search customer
    @GetMapping("/customers/search")
    public List<User> searchCustomers(
            @RequestParam String keyword,
            @RequestParam String adminEmail) {

        checkAdmin(adminEmail);
        return adminService.searchCustomers(keyword);
    }
}
