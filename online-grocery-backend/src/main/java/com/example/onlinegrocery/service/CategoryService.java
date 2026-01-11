package com.example.onlinegrocery.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.onlinegrocery.model.Category;
import com.example.onlinegrocery.repository.CategoryRepository;

@Service
public class CategoryService {

    private final CategoryRepository categoryRepository;

    public CategoryService(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    public Category addCategory(String name) {
        if (categoryRepository.existsByName(name)) {
            throw new RuntimeException("Category already exists");
        }
        return categoryRepository.save(new Category(name));
    }

    public List<Category> getAllCategories() {
        return categoryRepository.findAll();
    }
}
