package com.sdewa.ArusKu.dto.filter;

import com.sdewa.ArusKu.enums.TransactionType;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "Filter parameters for category queries")
public class CategoryFilterDto {
    
    @Schema(description = "Filter by category type (INCOME or EXPENSE)", example = "EXPENSE", required = false)
    private TransactionType type;
    
    @Schema(description = "Search by category name (case-insensitive)", example = "Makanan", required = false)
    private String name;
    
    @Schema(description = "Filter by default status", example = "false", required = false)
    private Boolean isDefault;
    
    @Schema(description = "Page number (0-indexed)", example = "0", defaultValue = "0")
    @Builder.Default
    private Integer page = 0;
    
    @Schema(description = "Number of items per page", example = "10", defaultValue = "10")
    @Builder.Default
    private Integer size = 10;
    
    @Schema(description = "Sort field", example = "name", defaultValue = "createdAt", 
            allowableValues = {"name", "type", "createdAt", "updatedAt"})
    @Builder.Default
    private String sortBy = "createdAt";
    
    @Schema(description = "Sort direction", example = "ASC", defaultValue = "DESC",
            allowableValues = {"ASC", "DESC"})
    @Builder.Default
    private String sortDirection = "DESC";
}
