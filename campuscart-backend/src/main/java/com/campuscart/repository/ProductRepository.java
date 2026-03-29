package com.campuscart.repository;

import com.campuscart.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Long> {
    List<Product> findByStatus(String status);
    List<Product> findByCategoryAndStatus(String category, String status);
    List<Product> findBySellerId(Long sellerId);
    List<Product> findByTitleContainingIgnoreCaseAndStatus(String title, String status);
}
