package com.campuscart.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Table(name = "reports")
@Data
@NoArgsConstructor
public class Report {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "reporter_id", nullable = false)
    private User reporter;

    // The ID of the targeted User or Product
    @Column(nullable = false)
    private Long targetId;

    @Column(nullable = false)
    private String targetType; // "USER" or "PRODUCT"

    @Column(nullable = false, length = 1000)
    private String reason;

    private String status = "PENDING"; // PENDING, RESOLVED, DISMISSED

    @Column(updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();
}
