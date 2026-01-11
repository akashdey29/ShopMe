package com.example.onlinegrocery.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.onlinegrocery.model.Category;
import com.example.onlinegrocery.service.CategoryService;

@RestController
@RequestMapping("/api/categories")
@CrossOrigin(origins = "http://localhost:4200")
public class CategoryController {

    private void checkAdmin(String adminEmail) {
        if (!"admin@gmail.com".equals(adminEmail)) {
            throw new RuntimeException("Unauthorized");
        }
    }

    private final CategoryService categoryService;

    public CategoryController(CategoryService categoryService) {
        this.categoryService = categoryService;
    }

    @PostMapping
    public Category addCategory(
            @RequestParam String adminEmail,
            @RequestBody Category category) {

        checkAdmin(adminEmail);
        return categoryService.addCategory(category.getName());
    }

    @GetMapping
    public List<Category> getCategories() {
        return categoryService.getAllCategories();
    }
}
