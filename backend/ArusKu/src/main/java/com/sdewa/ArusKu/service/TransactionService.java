package com.sdewa.ArusKu.service;

import com.sdewa.ArusKu.dto.filter.TransactionFilterDto;
import com.sdewa.ArusKu.dto.request.TransactionRequest;
import com.sdewa.ArusKu.dto.response.CategoryResponse;
import com.sdewa.ArusKu.dto.response.TransactionResponse;
import com.sdewa.ArusKu.entity.Category;
import com.sdewa.ArusKu.entity.Transaction;
import com.sdewa.ArusKu.entity.User;
import com.sdewa.ArusKu.enums.TransactionType;
import com.sdewa.ArusKu.repository.CategoryRepository;
import com.sdewa.ArusKu.repository.TransactionRepository;
import com.sdewa.ArusKu.specification.TransactionSpecification;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;

@Service
@RequiredArgsConstructor
public class TransactionService {
    
    private final TransactionRepository transactionRepository;
    private final CategoryRepository categoryRepository;
    
    @Transactional
    public TransactionResponse createTransaction(TransactionRequest request, User user) {
        // Verify category belongs to user
        Category category = categoryRepository.findByIdAndUserId(request.getCategoryId(), user.getId())
                .orElseThrow(() -> new RuntimeException("Category not found"));
        
        // Verify type matches category type
        if (!category.getType().equals(request.getType())) {
            throw new RuntimeException("Transaction type must match category type");
        }
        
        Transaction transaction = Transaction.builder()
                .amount(request.getAmount())
                .type(request.getType())
                .category(category)
                .user(user)
                .description(request.getDescription())
                .transactionDate(request.getTransactionDate() != null ? request.getTransactionDate() : LocalDate.now())
                .build();
        
        Transaction saved = transactionRepository.save(transaction);
        return mapToResponse(saved);
    }
    
    @Transactional(readOnly = true)
    public Page<TransactionResponse> getUserTransactions(User user, Pageable pageable) {
        return transactionRepository.findByUserId(user.getId(), pageable)
                .map(this::mapToResponse);
    }
    
    @Transactional(readOnly = true)
    public TransactionResponse getTransactionById(Long id, User user) {
        Transaction transaction = transactionRepository.findByIdAndUserId(id, user.getId())
                .orElseThrow(() -> new RuntimeException("Transaction not found"));
        return mapToResponse(transaction);
    }
    
    @Transactional(readOnly = true)
    public Page<TransactionResponse> getTransactionsByFilters(User user, TransactionFilterDto filter) {
        Sort sort = Sort.by(Sort.Direction.fromString(filter.getSortDirection()), filter.getSortBy());
        Pageable pageable = PageRequest.of(filter.getPage(), filter.getSize(), sort);

        Specification<Transaction> spec = TransactionSpecification.withFilters(user, filter);
        
        return transactionRepository.findAll(spec, pageable)
                .map(this::mapToResponse);
    }
    
    @Transactional
    public TransactionResponse updateTransaction(Long id, TransactionRequest request, User user) {
        Transaction transaction = transactionRepository.findByIdAndUserId(id, user.getId())
                .orElseThrow(() -> new RuntimeException("Transaction not found"));
        
        // Verify category belongs to user
        Category category = categoryRepository.findByIdAndUserId(request.getCategoryId(), user.getId())
                .orElseThrow(() -> new RuntimeException("Category not found"));
        
        // Verify type matches category type
        if (!category.getType().equals(request.getType())) {
            throw new RuntimeException("Transaction type must match category type");
        }
        
        transaction.setAmount(request.getAmount());
        transaction.setType(request.getType());
        transaction.setCategory(category);
        transaction.setDescription(request.getDescription());
        transaction.setTransactionDate(request.getTransactionDate());
        
        Transaction updated = transactionRepository.save(transaction);
        return mapToResponse(updated);
    }
    
    @Transactional
    public void deleteTransaction(Long id, User user) {
        Transaction transaction = transactionRepository.findByIdAndUserId(id, user.getId())
                .orElseThrow(() -> new RuntimeException("Transaction not found"));
        
        transactionRepository.delete(transaction);
    }
    
    private TransactionResponse mapToResponse(Transaction transaction) {
        return TransactionResponse.builder()
                .id(transaction.getId())
                .amount(transaction.getAmount())
                .type(transaction.getType())
                .category(mapCategoryToResponse(transaction.getCategory()))
                .description(transaction.getDescription())
                .transactionDate(transaction.getTransactionDate())
                .createdAt(transaction.getCreatedAt())
                .updatedAt(transaction.getUpdatedAt())
                .build();
    }
    
    private CategoryResponse mapCategoryToResponse(Category category) {
        return CategoryResponse.builder()
                .id(category.getId())
                .name(category.getName())
                .type(category.getType())
                .icon(category.getIcon())
                .color(category.getColor())
                .build();
    }
}
