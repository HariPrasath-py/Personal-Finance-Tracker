package com.finance.tracker.controller;

import com.finance.tracker.entity.Category;
import com.finance.tracker.service.CategoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/categories")
@CrossOrigin(origins = "http://localhost:5173")
public class CategoryController {

    @Autowired
    private CategoryService categoryService;

    @GetMapping
    public ResponseEntity<List<Category>> getCategories(Authentication authentication) {
        return ResponseEntity.ok(categoryService.getCategories(authentication.getName()));
    }

    @PostMapping
    public ResponseEntity<Category> createCategory(@RequestBody Category category, Authentication authentication) {
        return ResponseEntity.ok(categoryService.createCategory(category, authentication.getName()));
    }
}
