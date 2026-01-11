package com.example.onlinegrocery.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.onlinegrocery.model.Product;
import com.example.onlinegrocery.service.ProductService;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "http://localhost:4200")
public class ProductController {

    private void checkAdmin(String adminEmail) {
        if (!"admin@gmail.com".equals(adminEmail)) {
            throw new RuntimeException("Unauthorized");
        }
    }

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    // ADMIN
    @PostMapping
    public Product addProduct(
            @RequestParam String adminEmail,
            @RequestParam Long categoryId,
            @RequestBody Product product) {

        checkAdmin(adminEmail);
        return productService.addProduct(product, categoryId);
    }

    @PutMapping("/{id}")
    public Product updateProduct(
            @PathVariable Long id,
            @RequestParam String adminEmail,
            @RequestBody Product product) {

        checkAdmin(adminEmail);
        return productService.updateProduct(id, product);
    }

    @DeleteMapping("/{id}")
    public void deleteProduct(
            @PathVariable Long id,
            @RequestParam String adminEmail) {

        checkAdmin(adminEmail);
        productService.deleteProduct(id);
    }

    // CUSTOMER
    @GetMapping
    public List<Product> getAllProducts() {
        return productService.getAllProducts();
    }

    @GetMapping("/search")
    public List<Product> searchProducts(
            @RequestParam(required = false) String name,
            @RequestParam(required = false) String category) {

        if (name != null) {
            return productService.searchByName(name);
        }
        if (category != null) {
            return productService.searchByCategory(category);
        }
        return productService.getAllProducts();
    }
}
