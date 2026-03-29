package com.campuscart.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Table(name = "products")
@Data
@NoArgsConstructor
public class Product {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "seller_id", nullable = false)
    private User seller;

    @Column(nullable = false)
    private String title;

    @Column(length = 1000)
    private String description;

    @Column(nullable = false)
    private Double price;

    private String conditionState; // e.g. "NEW", "LIKE_NEW", "USED"

    private String category;

    private String status = "AVAILABLE"; // AVAILABLE, SOLD

    private String imageUrl; // For local/Cloudinary storage implementation

    @Column(updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();
    
}
