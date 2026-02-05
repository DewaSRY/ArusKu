package com.sdewa.ArusKu.service;

import com.sdewa.ArusKu.dto.filter.CategoryFilterDto;
import com.sdewa.ArusKu.dto.request.CategoryRequest;
import com.sdewa.ArusKu.dto.response.CategoryResponse;
import com.sdewa.ArusKu.entity.Category;
import com.sdewa.ArusKu.entity.User;
import com.sdewa.ArusKu.enums.TransactionType;
import com.sdewa.ArusKu.repository.CategoryRepository;
import com.sdewa.ArusKu.specification.CategorySpecification;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CategoryService {
    
    private final CategoryRepository categoryRepository;
    
    @Transactional
    public CategoryResponse createCategory(CategoryRequest request, User user) {
        // Check if category already exists
        if (categoryRepository.existsByUserIdAndNameAndType(user.getId(), request.getName(), request.getType())) {
            throw new RuntimeException("Category with this name and type already exists");
        }
        
        Category category = Category.builder()
                .name(request.getName())
                .type(request.getType())
                .user(user)
                .icon(request.getIcon())
                .color(request.getColor())
                .isDefault(false)
                .build();
        
        Category saved = categoryRepository.save(category);
        return mapToResponse(saved);
    }
    
    @Transactional(readOnly = true)
    public List<CategoryResponse> getUserCategories(User user) {
        return categoryRepository.findByUserId(user.getId())
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }
    
    @Transactional(readOnly = true)
    public Page<CategoryResponse> getCategoriesWithFilter(User user, CategoryFilterDto filter) {
        Sort sort = Sort.by(Sort.Direction.fromString(filter.getSortDirection()), filter.getSortBy());
        Pageable pageable = PageRequest.of(filter.getPage(), filter.getSize(), sort);

        return categoryRepository.findAll(CategorySpecification.withFilters(user, filter), pageable)
                .map(this::mapToResponse);
    }

    @Transactional(readOnly = true)
    public List<CategoryResponse> getUserCategoriesByType(User user, TransactionType type) {
        return categoryRepository.findByUserIdAndType(user.getId(), type)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }
    
    @Transactional(readOnly = true)
    public CategoryResponse getCategoryById(Long id, User user) {
        Category category = categoryRepository.findByIdAndUserId(id, user.getId())
                .orElseThrow(() -> new RuntimeException("Category not found"));
        return mapToResponse(category);
    }
    
    @Transactional
    public CategoryResponse updateCategory(Long id, CategoryRequest request, User user) {
        Category category = categoryRepository.findByIdAndUserId(id, user.getId())
                .orElseThrow(() -> new RuntimeException("Category not found"));
        
        // Check if new name conflicts with existing category
        if (!category.getName().equals(request.getName()) && 
            categoryRepository.existsByUserIdAndNameAndType(user.getId(), request.getName(), request.getType())) {
            throw new RuntimeException("Category with this name already exists");
        }
        
        category.setName(request.getName());
        category.setType(request.getType());
        category.setIcon(request.getIcon());
        category.setColor(request.getColor());
        
        Category updated = categoryRepository.save(category);
        return mapToResponse(updated);
    }
    
    @Transactional
    public void deleteCategory(Long id, User user) {
        Category category = categoryRepository.findByIdAndUserId(id, user.getId())
                .orElseThrow(() -> new RuntimeException("Category not found"));
        
        categoryRepository.delete(category);
    }
    
    private CategoryResponse mapToResponse(Category category) {
        return CategoryResponse.builder()
                .id(category.getId())
                .name(category.getName())
                .type(category.getType())
                .icon(category.getIcon())
                .color(category.getColor())
                .isDefault(category.getIsDefault())
                .createdAt(category.getCreatedAt())
                .updatedAt(category.getUpdatedAt())
                .build();
    }
}
