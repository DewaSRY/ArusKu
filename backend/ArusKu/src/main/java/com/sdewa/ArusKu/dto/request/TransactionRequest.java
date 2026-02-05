package com.sdewa.ArusKu.dto.request;

import com.sdewa.ArusKu.enums.TransactionType;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "Request object for creating or updating a transaction")
public class TransactionRequest {
    
    @Schema(description = "Transaction amount in rupiah", example = "50000.00", required = true)
    @NotNull(message = "Amount is required")
    @DecimalMin(value = "0.01", message = "Amount must be greater than 0")
    private BigDecimal amount;
    
    @Schema(description = "Type of transaction (INCOME or EXPENSE)", example = "EXPENSE", required = true)
    @NotNull(message = "Type is required")
    private TransactionType type;
    
    @Schema(description = "ID of the category for this transaction", example = "1", required = true)
    @NotNull(message = "Category ID is required")
    private Long categoryId;
    
    @Schema(description = "Additional notes or description for the transaction", 
            example = "Makan siang di restoran", required = false)
    private String description;
    
    @Schema(description = "Date when the transaction occurred (defaults to today if not provided)", 
            example = "2026-02-05", required = false)
    private LocalDate transactionDate;
}
