package com.sdewa.ArusKu.dto.response;

import com.sdewa.ArusKu.enums.TransactionType;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "Response object containing transaction details")
public class TransactionResponse {
    
    @Schema(description = "Transaction ID", example = "1")
    private Long id;
    
    @Schema(description = "Transaction amount in rupiah", example = "50000.00")
    private BigDecimal amount;
    
    @Schema(description = "Transaction type", example = "EXPENSE")
    private TransactionType type;
    
    @Schema(description = "Category details")
    private CategoryResponse category;
    
    @Schema(description = "Transaction description/notes", example = "Makan siang di restoran")
    private String description;
    
    @Schema(description = "Transaction date", example = "2026-02-05")
    private LocalDate transactionDate;
    
    @Schema(description = "Creation timestamp", example = "2026-02-05T12:30:00")
    private LocalDateTime createdAt;
    
    @Schema(description = "Last update timestamp", example = "2026-02-05T12:30:00")
    private LocalDateTime updatedAt;
}
