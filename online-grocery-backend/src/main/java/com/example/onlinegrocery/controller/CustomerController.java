// package com.example.onlinegrocery.controller;

// import java.util.List;

// import org.springframework.http.ResponseEntity;
// import org.springframework.web.bind.annotation.CrossOrigin;
// import org.springframework.web.bind.annotation.GetMapping;
// import org.springframework.web.bind.annotation.PathVariable;
// import org.springframework.web.bind.annotation.PutMapping;
// import org.springframework.web.bind.annotation.RequestBody;
// import org.springframework.web.bind.annotation.RequestMapping;
// import org.springframework.web.bind.annotation.RestController;

// import com.example.onlinegrocery.dto.UpdateCustomerRequest;
// import com.example.onlinegrocery.model.User;
// import com.example.onlinegrocery.service.UserService;

// import jakarta.validation.Valid;

// @RestController
// @RequestMapping("/api/customers")
// @CrossOrigin(origins = "http://localhost:4200")
// public class CustomerController {

//     private final UserService userService;

//     public CustomerController(UserService userService) {
//         this.userService = userService;
//     }

//     // ✅ CUSTOMER: get own profile
//     @GetMapping("/{id}")
//     public ResponseEntity<User> getCustomer(@PathVariable Long id) {
//         return ResponseEntity.ok(userService.getCustomerById(id));
//     }

//     // ✅ CUSTOMER: update profile
//    @PutMapping("/{id}")
// public ResponseEntity<User> updateCustomer(
//         @PathVariable Long id,
//         @Valid @RequestBody UpdateCustomerRequest request) {

//     return ResponseEntity.ok(
//             userService.updateCustomer(id, request)
//     );
// }

//     // ✅ ADMIN: view all customers
//     @GetMapping
//     public ResponseEntity<List<User>> getAllCustomers() {
//         return ResponseEntity.ok(userService.getAllCustomers());
//     }
// }
package com.example.onlinegrocery.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.onlinegrocery.dto.UpdateCustomerRequest;
import com.example.onlinegrocery.model.User;
import com.example.onlinegrocery.service.UserService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/customers")
@CrossOrigin(origins = "http://localhost:4200")
public class CustomerController {

    private final UserService userService;

    public CustomerController(UserService userService) {
        this.userService = userService;
    }

    // ✅ CUSTOMER: get own profile
    @GetMapping("/{id}")
    public ResponseEntity<User> getCustomer(@PathVariable Long id) {
        return ResponseEntity.ok(userService.getCustomerById(id));
    }

    // ✅ CUSTOMER: update profile
    @PutMapping("/{id}")
    public ResponseEntity<User> updateCustomer(
            @PathVariable Long id,
            @Valid @RequestBody UpdateCustomerRequest request) {

        return ResponseEntity.ok(
                userService.updateCustomer(id, request)
        );
    }

    // ✅ ADMIN: view all customers
    @GetMapping
    public ResponseEntity<List<User>> getAllCustomers() {
        return ResponseEntity.ok(userService.getAllCustomers());
    }

    // 🔥 ADMIN: activate / deactivate customer (NEW)
    @PutMapping("/{id}/status")
    public ResponseEntity<User> updateCustomerStatus(
            @PathVariable Long id,
            @RequestBody StatusRequest request) {

        return ResponseEntity.ok(
                userService.updateStatus(id, request.getStatus())
        );
    }

    // helper DTO
    static class StatusRequest {
        private String status;

        public String getStatus() {
            return status;
        }

        public void setStatus(String status) {
            this.status = status;
        }
    }
}
