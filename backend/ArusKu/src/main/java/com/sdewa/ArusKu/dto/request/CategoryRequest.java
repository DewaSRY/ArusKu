package com.sdewa.ArusKu.dto.request;

import com.sdewa.ArusKu.enums.TransactionType;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "Request object for creating or updating a category")
public class CategoryRequest {
    
    @Schema(description = "Name of the category", example = "Makanan", required = true)
    @NotBlank(message = "Category name is required")
    @Size(max = 100, message = "Category name must not exceed 100 characters")
    private String name;
    
    @Schema(description = "Type of category (INCOME or EXPENSE)", example = "EXPENSE", required = true)
    @NotNull(message = "Type is required")
    private TransactionType type;
    
    @Schema(description = "Icon identifier for the category", example = "food-icon", required = false)
    @Size(max = 50, message = "Icon must not exceed 50 characters")
    private String icon;
    
    @Schema(description = "Color code for the category", example = "#FF5733", required = false)
    @Size(max = 20, message = "Color must not exceed 20 characters")
    private String color;
}
