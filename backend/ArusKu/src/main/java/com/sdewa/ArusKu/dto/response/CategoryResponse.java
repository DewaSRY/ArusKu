package com.sdewa.ArusKu.dto.response;

import com.sdewa.ArusKu.enums.TransactionType;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "Response object containing category details")
public class CategoryResponse {
    
    @Schema(description = "Category ID", example = "1")
    private Long id;
    
    @Schema(description = "Category name", example = "Makanan")
    private String name;
    
    @Schema(description = "Category type", example = "EXPENSE")
    private TransactionType type;
    
    @Schema(description = "Icon identifier", example = "food-icon")
    private String icon;
    
    @Schema(description = "Color code", example = "#FF5733")
    private String color;
    
    @Schema(description = "Whether this is a default system category", example = "false")
    private Boolean isDefault;
    
    @Schema(description = "Creation timestamp", example = "2026-02-05T10:30:00")
    private LocalDateTime createdAt;
    
    @Schema(description = "Last update timestamp", example = "2026-02-05T10:30:00")
    private LocalDateTime updatedAt;
}
