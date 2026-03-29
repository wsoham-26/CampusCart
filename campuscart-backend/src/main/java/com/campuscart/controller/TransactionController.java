package com.campuscart.controller;

import com.campuscart.model.Transaction;
import com.campuscart.repository.TransactionRepository;
import com.campuscart.security.UserDetailsImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/transactions")
public class TransactionController {

    @Autowired
    TransactionRepository transactionRepository;

    @GetMapping("/history")
    public ResponseEntity<List<Transaction>> getMyTransactionHistory() {
        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        Long userId = userDetails.getId();
        
        List<Transaction> transactions = transactionRepository.findByBuyerIdOrSellerId(userId, userId);
        return ResponseEntity.ok(transactions);
    }
}
