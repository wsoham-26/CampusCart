package com.campuscart.controller;

import com.campuscart.model.Product;
import com.campuscart.model.User;
import com.campuscart.repository.ProductRepository;
import com.campuscart.repository.UserRepository;
import com.campuscart.security.UserDetailsImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/products")
public class ProductController {

    @Autowired
    ProductRepository productRepository;

    @Autowired
    UserRepository userRepository;

    @GetMapping
    public List<Product> getAllAvailableProducts() {
        return productRepository.findByStatus("AVAILABLE");
    }

    @GetMapping("/{id}")
    public ResponseEntity<Product> getProductById(@PathVariable Long id) {
        return productRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<?> createProduct(@RequestBody Product productRequest) {
        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        User seller = userRepository.findById(userDetails.getId()).orElse(null);

        if (seller == null) {
            return ResponseEntity.badRequest().body("User not found");
        }

        Product product = new Product();
        product.setTitle(productRequest.getTitle());
        product.setDescription(productRequest.getDescription());
        product.setPrice(productRequest.getPrice());
        product.setConditionState(productRequest.getConditionState());
        product.setCategory(productRequest.getCategory());
        product.setImageUrl(productRequest.getImageUrl());
        product.setSeller(seller);
        product.setStatus("AVAILABLE");

        productRepository.save(product);
        return ResponseEntity.ok(product);
    }

    // Add endpoint for update and delete etc.
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteProduct(@PathVariable Long id) {
        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        Product product = productRepository.findById(id).orElse(null);

        if (product == null) return ResponseEntity.notFound().build();

        if (product.getSeller().getId().equals(userDetails.getId())) {
            productRepository.delete(product);
            return ResponseEntity.ok("Product deleted successfully");
        } else {
             return ResponseEntity.status(403).body("Not authorized to delete this product");
        }
    }
}
