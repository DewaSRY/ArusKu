package com.sdewa.ArusKu.controller;

import com.sdewa.ArusKu.dto.filter.TransactionFilterDto;
import com.sdewa.ArusKu.dto.request.TransactionRequest;
import com.sdewa.ArusKu.dto.response.MessageResponse;
import com.sdewa.ArusKu.dto.response.TransactionResponse;
import com.sdewa.ArusKu.entity.User;
import com.sdewa.ArusKu.service.TransactionService;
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
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/transactions")
@RequiredArgsConstructor
@Tag(name = "Transactions", description = "Transaction management APIs for income and expense tracking")
@SecurityRequirement(name = "bearerAuth")
public class TransactionController {
    
    private final TransactionService transactionService;
    
    @Operation(summary = "Add new transaction", 
               description = "Add a new income or expense transaction with category and optional description")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "201", description = "Transaction created successfully",
                    content = @Content(schema = @Schema(implementation = TransactionResponse.class))),
            @ApiResponse(responseCode = "400", description = "Invalid request or category not found",
                    content = @Content(schema = @Schema(implementation = MessageResponse.class)))
    })
    @PostMapping
    public ResponseEntity<?> createTransaction(
            @Valid @RequestBody TransactionRequest request,
            @AuthenticationPrincipal User user) {
        try {
            TransactionResponse response = transactionService.createTransaction(request, user);
            return ResponseEntity.status(HttpStatus.CREATED).body(response);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(MessageResponse.of(e.getMessage()));
        }
    }
    
    @Operation(summary = "Get all transactions", description = "Get paginated list of all transactions for authenticated user with optional filters")
    @ApiResponse(responseCode = "200", description = "Transactions retrieved successfully")
    @GetMapping
    public ResponseEntity<Page<TransactionResponse>> getAllTransactions(
            TransactionFilterDto filter,
            @AuthenticationPrincipal User user) {
        
        Page<TransactionResponse> transactions = transactionService.getTransactionsByFilters(user, filter);
        return ResponseEntity.ok(transactions);
    }
    
    @Operation(summary = "Get transaction by ID", description = "Get a specific transaction by ID")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Transaction found",
                    content = @Content(schema = @Schema(implementation = TransactionResponse.class))),
            @ApiResponse(responseCode = "404", description = "Transaction not found",
                    content = @Content(schema = @Schema(implementation = MessageResponse.class)))
    })
    @GetMapping("/{id}")
    public ResponseEntity<?> getTransactionById(
            @PathVariable Long id,
            @AuthenticationPrincipal User user) {
        try {
            TransactionResponse response = transactionService.getTransactionById(id, user);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(MessageResponse.of(e.getMessage()));
        }
    }
    
    @Operation(summary = "Filter transactions", 
            description = "Get transactions with comprehensive filters: type, category, date range, amount range, description search")
    @ApiResponse(responseCode = "200", description = "Filtered transactions retrieved successfully")
    @GetMapping("/filter")
    public ResponseEntity<Page<TransactionResponse>> getTransactionsByFilter(
            TransactionFilterDto filter,
            @AuthenticationPrincipal User user) {

        Page<TransactionResponse> transactions = transactionService.getTransactionsByFilters(user, filter);
        return ResponseEntity.ok(transactions);
    }
    
    @Operation(summary = "Update transaction", description = "Update an existing transaction")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Transaction updated successfully",
                    content = @Content(schema = @Schema(implementation = TransactionResponse.class))),
            @ApiResponse(responseCode = "404", description = "Transaction not found",
                    content = @Content(schema = @Schema(implementation = MessageResponse.class)))
    })
    @PutMapping("/{id}")
    public ResponseEntity<?> updateTransaction(
            @PathVariable Long id,
            @Valid @RequestBody TransactionRequest request,
            @AuthenticationPrincipal User user) {
        try {
            TransactionResponse response = transactionService.updateTransaction(id, request, user);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(MessageResponse.of(e.getMessage()));
        }
    }
    
    @Operation(summary = "Delete transaction", description = "Delete a transaction by ID")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Transaction deleted successfully",
                    content = @Content(schema = @Schema(implementation = MessageResponse.class))),
            @ApiResponse(responseCode = "404", description = "Transaction not found",
                    content = @Content(schema = @Schema(implementation = MessageResponse.class)))
    })
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteTransaction(
            @PathVariable Long id,
            @AuthenticationPrincipal User user) {
        try {
            transactionService.deleteTransaction(id, user);
            return ResponseEntity.ok(MessageResponse.of("Transaction deleted successfully"));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(MessageResponse.of(e.getMessage()));
        }
    }
}
