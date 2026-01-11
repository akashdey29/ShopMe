package com.example.onlinegrocery.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.onlinegrocery.model.User;
import com.example.onlinegrocery.repository.UserRepository;

@Service
public class AdminService {

    private final UserRepository userRepository;

    public AdminService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // 1️⃣ View all customers
    public List<User> getAllCustomers() {
        return userRepository.findAll()
                .stream()
                .filter(u -> u.getRole().name().equals("CUSTOMER"))
                .toList();
    }

    // 2️⃣ Activate / Deactivate customer
    public User updateCustomerStatus(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (user.getStatus().equals("ACTIVE")) {
            user.setStatus("INACTIVE");
        } else {
            user.setStatus("ACTIVE");
        }

        return userRepository.save(user);
    }

    // 3️⃣ Search customers by name or email domain
    public List<User> searchCustomers(String keyword) {
        return userRepository.findAll()
                .stream()
                .filter(u -> u.getRole().name().equals("CUSTOMER"))
                .filter(u ->
                        u.getName().toLowerCase().contains(keyword.toLowerCase()) ||
                        u.getEmail().toLowerCase().contains(keyword.toLowerCase())
                )
                .toList();
    }
}
