package com.campuscart.controller;

import com.campuscart.model.Product;
import com.campuscart.repository.ProductRepository;
import com.campuscart.repository.ReportRepository;
import com.campuscart.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    @Autowired
    ProductRepository productRepository;

    @Autowired
    ReportRepository reportRepository;

    @Autowired
    UserRepository userRepository;

    @GetMapping("/products")
    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    @DeleteMapping("/products/{id}")
    public ResponseEntity<?> deleteProduct(@PathVariable Long id) {
        if (productRepository.existsById(id)) {
            productRepository.deleteById(id);
            return ResponseEntity.ok("Product deleted by admin");
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping("/reports")
    public ResponseEntity<?> getAllReports() {
        return ResponseEntity.ok(reportRepository.findAll());
    }

    @PostMapping("/reports/{id}/resolve")
    public ResponseEntity<?> resolveReport(@PathVariable Long id) {
        return reportRepository.findById(id).map(report -> {
            report.setStatus("RESOLVED");
            reportRepository.save(report);
            return ResponseEntity.ok("Report resolved");
        }).orElse(ResponseEntity.notFound().build());
    }
}
