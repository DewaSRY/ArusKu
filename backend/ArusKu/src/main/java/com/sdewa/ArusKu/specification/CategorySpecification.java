package com.sdewa.ArusKu.specification;

import com.sdewa.ArusKu.dto.filter.CategoryFilterDto;
import com.sdewa.ArusKu.entity.Category;
import com.sdewa.ArusKu.entity.User;
import jakarta.persistence.criteria.Predicate;
import org.springframework.data.jpa.domain.Specification;

import java.util.ArrayList;
import java.util.List;

public class CategorySpecification {
    
    public static Specification<Category> withFilters(User user, CategoryFilterDto filter) {
        
        return (root, query, criteriaBuilder) -> {
            List<Predicate> predicates = new ArrayList<>();
            
            // Always filter by user
            predicates.add(criteriaBuilder.equal(root.get("user"), user));
            
            // Filter by type (only if not null)
            if (filter.getType() != null) {
                predicates.add(criteriaBuilder.equal(root.get("type"), filter.getType()));
            }
            
            // Search by name (only if not null and not empty)
            if (filter.getName() != null && !filter.getName().isEmpty()) {
                predicates.add(criteriaBuilder.like(
                        criteriaBuilder.lower(root.get("name")),
                        "%" + filter.getName().toLowerCase() + "%"
                ));
            }
            
            // Filter by isDefault (only if not null)
            if (filter.getIsDefault() != null) {
                predicates.add(criteriaBuilder.equal(root.get("isDefault"), filter.getIsDefault()));
            }
            
            return criteriaBuilder.and(predicates.toArray(new Predicate[0]));
        };
    }
}
