package com.sdewa.ArusKu.controller;

import com.sdewa.ArusKu.dto.filter.CategoryFilterDto;
import com.sdewa.ArusKu.dto.request.CategoryRequest;
import com.sdewa.ArusKu.dto.response.CategoryResponse;
import com.sdewa.ArusKu.dto.response.MessageResponse;
import com.sdewa.ArusKu.entity.User;
import com.sdewa.ArusKu.enums.TransactionType;
import com.sdewa.ArusKu.service.CategoryService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/categories")
@RequiredArgsConstructor
@Tag(name = "Categories", description = "Category management APIs")
@SecurityRequirement(name = "bearerAuth")
public class CategoryController {
    
    private final CategoryService categoryService;
    
    @Operation(summary = "Create new category", description = "Create a new income or expense category")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "201", description = "Category created successfully",
                    content = @Content(schema = @Schema(implementation = CategoryResponse.class))),
            @ApiResponse(responseCode = "400", description = "Category already exists",
                    content = @Content(schema = @Schema(implementation = MessageResponse.class)))
    })
    @PostMapping
    public ResponseEntity<?> createCategory(
            @Valid @RequestBody CategoryRequest request,
            Authentication authentication) {
        try {
            User user = (User) authentication.getPrincipal();
            CategoryResponse response = categoryService.createCategory(request, user);
            return ResponseEntity.status(HttpStatus.CREATED).body(response);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(MessageResponse.of(e.getMessage()));
        }
    }
    
    @Operation(summary = "Get all categories", description = "Get all categories for authenticated user")
    @ApiResponse(responseCode = "200", description = "Categories retrieved successfully")
    @GetMapping
    public ResponseEntity<List<CategoryResponse>> getAllCategories(Authentication authentication) {
        User user = (User) authentication.getPrincipal();

        List<CategoryResponse> categories = categoryService.getUserCategories(user);
        return ResponseEntity.ok(categories);
    }
    
    @Operation(summary = "Get categories with filters and pagination", description = "Get paginated categories with optional filters: type, name search, default status")
    @ApiResponse(responseCode = "200", description = "Filtered categories retrieved successfully")
    @GetMapping("/filter")
    public ResponseEntity<Page<CategoryResponse>> getCategoriesWithFilter(
            CategoryFilterDto filter,
            Authentication authentication) {
        User user = (User) authentication.getPrincipal();

        Page<CategoryResponse> categories = categoryService.getCategoriesWithFilter(user, filter);
        return ResponseEntity.ok(categories);
    }

    @Operation(summary = "Get categories by type", description = "Get categories filtered by type (INCOME or EXPENSE)")
    @ApiResponse(responseCode = "200", description = "Categories retrieved successfully")
    @GetMapping("/type/{type}")
    public ResponseEntity<List<CategoryResponse>> getCategoriesByType(
            @PathVariable TransactionType type,
            Authentication authentication) {
        User user = (User) authentication.getPrincipal();
        List<CategoryResponse> categories = categoryService.getUserCategoriesByType(user, type);
        return ResponseEntity.ok(categories);
    }
    
    @Operation(summary = "Get category by ID", description = "Get a specific category by ID")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Category found",
                    content = @Content(schema = @Schema(implementation = CategoryResponse.class))),
            @ApiResponse(responseCode = "404", description = "Category not found",
                    content = @Content(schema = @Schema(implementation = MessageResponse.class)))
    })
    @GetMapping("/{id}")
    public ResponseEntity<?> getCategoryById(
            @PathVariable Long id,
            Authentication authentication) {
        try {
            User user = (User) authentication.getPrincipal();
            CategoryResponse response = categoryService.getCategoryById(id, user);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(MessageResponse.of(e.getMessage()));
        }
    }
    
    @Operation(summary = "Update category", description = "Update an existing category")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Category updated successfully",
                    content = @Content(schema = @Schema(implementation = CategoryResponse.class))),
            @ApiResponse(responseCode = "404", description = "Category not found",
                    content = @Content(schema = @Schema(implementation = MessageResponse.class)))
    })
    @PutMapping("/{id}")
    public ResponseEntity<?> updateCategory(
            @PathVariable Long id,
            @Valid @RequestBody CategoryRequest request,
            Authentication authentication) {
        try {
            User user = (User) authentication.getPrincipal();
            CategoryResponse response = categoryService.updateCategory(id, request, user);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(MessageResponse.of(e.getMessage()));
        }
    }
    
    @Operation(summary = "Delete category", description = "Delete a category by ID")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Category deleted successfully",
                    content = @Content(schema = @Schema(implementation = MessageResponse.class))),
            @ApiResponse(responseCode = "404", description = "Category not found",
                    content = @Content(schema = @Schema(implementation = MessageResponse.class)))
    })
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteCategory(
            @PathVariable Long id,
            Authentication authentication) {
        try {
            User user = (User) authentication.getPrincipal();
            categoryService.deleteCategory(id, user);
            return ResponseEntity.ok(MessageResponse.of("Category deleted successfully"));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(MessageResponse.of(e.getMessage()));
        }
    }
}
