package com.example.onlinegrocery.service;
import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.example.onlinegrocery.dto.LoginResponse;
import com.example.onlinegrocery.dto.UpdateCustomerRequest;
import com.example.onlinegrocery.model.Role;
import com.example.onlinegrocery.model.User;
import com.example.onlinegrocery.repository.UserRepository;

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public User registerCustomer(User user) {

        // Set role explicitly
        user.setRole(Role.CUSTOMER);
        user.setStatus("ACTIVE");

        return userRepository.save(user);
    }
    public LoginResponse login(String email, String password) {

    // ----- ADMIN LOGIN -----
    if (email.equals("admin@gmail.com") && password.equals("Admin@123")) {
        return new LoginResponse(
            0L,
            "Admin",
            "admin@gmail.com",
            "ADMIN"
        );
    }

    // ----- CUSTOMER LOGIN -----
    Optional<User> optionalUser = userRepository.findByEmail(email);

    if (optionalUser.isEmpty()) {
        throw new ResponseStatusException(
            HttpStatus.UNAUTHORIZED, "Invalid email or password"
        );
    }

    User user = optionalUser.get();

    if (!user.getPassword().equals(password)) {
        throw new ResponseStatusException(
            HttpStatus.UNAUTHORIZED, "Invalid email or password"
        );
    }

    if (!user.getStatus().equals("ACTIVE")) {
        throw new ResponseStatusException(
            HttpStatus.FORBIDDEN, "User account is inactive"
        );
    }

    return new LoginResponse(
        user.getId(),
        user.getName(),
        user.getEmail(),
        user.getRole().name()
    );
}

// ================= CUSTOMER PROFILE =================

// Get customer by ID
public User getCustomerById(Long id) {
    return userRepository.findById(id)
        .orElseThrow(() -> new ResponseStatusException(
            HttpStatus.NOT_FOUND, "Customer not found"
        ));
}

// Update customer profile
public User updateCustomer(Long id, UpdateCustomerRequest request) {

    User user = userRepository.findById(id)
        .orElseThrow(() -> new ResponseStatusException(
            HttpStatus.NOT_FOUND, "Customer not found"
        ));

    user.setName(request.getName());
    user.setPhone(request.getPhone());
    user.setAddress(request.getAddress());

    return userRepository.save(user);
}

// ================= ADMIN =================

// Get all customers (Admin)
public java.util.List<User> getAllCustomers() {
    return userRepository.findAll();
}
// Update customer status (Admin)
public User updateStatus(Long id, String status) {

    User user = userRepository.findById(id)
        .orElseThrow(() -> new ResponseStatusException(
            HttpStatus.NOT_FOUND, "Customer not found"
        ));

    user.setStatus(status);
    return userRepository.save(user);
}


}
