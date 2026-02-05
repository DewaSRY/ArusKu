package com.sdewa.ArusKu.dto.filter;

import com.sdewa.ArusKu.enums.TransactionType;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "Filter parameters for transaction queries")
public class TransactionFilterDto {
    
    @Schema(description = "Filter by transaction type (INCOME or EXPENSE)", example = "EXPENSE", required = false)
    private TransactionType type;
    
    @Schema(description = "Filter by category ID", example = "1", required = false)
    private Long categoryId;
    
    @Schema(description = "Filter by start date (inclusive)", example = "2026-01-01", required = false)
    @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
    private LocalDate startDate;
    
    @Schema(description = "Filter by end date (inclusive)", example = "2026-01-31", required = false)
    @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
    private LocalDate endDate;
    
    @Schema(description = "Filter by minimum amount", example = "10000", required = false)
    private BigDecimal minAmount;
    
    @Schema(description = "Filter by maximum amount", example = "100000", required = false)
    private BigDecimal maxAmount;
    
    @Schema(description = "Search in description (case-insensitive)", example = "makan", required = false)
    private String description;
    
    @Schema(description = "Page number (0-indexed)", example = "0", defaultValue = "0")
    @Builder.Default
    private Integer page = 0;
    
    @Schema(description = "Number of items per page", example = "10", defaultValue = "10")
    @Builder.Default
    private Integer size = 10;
    
    @Schema(description = "Sort field", example = "transactionDate", defaultValue = "transactionDate",
            allowableValues = {"transactionDate", "amount", "createdAt", "updatedAt"})
    @Builder.Default
    private String sortBy = "transactionDate";
    
    @Schema(description = "Sort direction", example = "DESC", defaultValue = "DESC",
            allowableValues = {"ASC", "DESC"})
    @Builder.Default
    private String sortDirection = "DESC";
}
