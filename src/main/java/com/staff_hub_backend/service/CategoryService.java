package com.staff_hub_backend.service;

import com.staff_hub_backend.entity.Category;

import java.util.List;

public interface CategoryService {

    public List<Category> getAllCategories();

    public Category saveCategory(Category category);

    void deleteCategory(Long id);
}
