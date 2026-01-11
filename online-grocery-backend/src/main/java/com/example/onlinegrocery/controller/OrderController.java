// package com.example.onlinegrocery.controller;

// import java.util.List;

// import org.springframework.web.bind.annotation.CrossOrigin;
// import org.springframework.web.bind.annotation.GetMapping;
// import org.springframework.web.bind.annotation.PathVariable;
// import org.springframework.web.bind.annotation.PostMapping;
// import org.springframework.web.bind.annotation.RequestBody;
// import org.springframework.web.bind.annotation.RequestMapping;
// import org.springframework.web.bind.annotation.RequestParam;
// import org.springframework.web.bind.annotation.RestController;

// import com.example.onlinegrocery.model.Order;
// import com.example.onlinegrocery.service.OrderService;

// @RestController
// @RequestMapping("/api/orders")
// @CrossOrigin(origins = "http://localhost:4200")
// public class OrderController {

//     private final OrderService orderService;

//     public OrderController(OrderService orderService) {
//         this.orderService = orderService;
//     }

//     // CUSTOMER: Place order
//     @PostMapping("/{userId}")
//     public Order placeOrder(
//             @PathVariable Long userId,
//             @RequestBody Order order) {

//         return orderService.placeOrder(userId, order);
//     }

//     // CUSTOMER: Order history
//     @GetMapping("/user/{userId}")
//     public List<Order> getUserOrders(@PathVariable Long userId) {
//         return orderService.getOrdersByUser(userId);
//     }

//     // ADMIN: View customer orders
//     @GetMapping("/admin/{userId}")
//     public List<Order> getOrdersByCustomer(
//             @PathVariable Long userId,
//             @RequestParam String adminEmail) {

//         if (!"admin@gmail.com".equals(adminEmail)) {
//             throw new RuntimeException("Unauthorized");
//         }
//         return orderService.getOrdersByCustomer(userId);
//     }
// }
package com.example.onlinegrocery.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.onlinegrocery.model.Order;
import com.example.onlinegrocery.service.OrderService;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "http://localhost:4200")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    // CUSTOMER: Place order
    @PostMapping("/{userId}")
    public Order placeOrder(
            @PathVariable Long userId,
            @RequestBody Order order) {

        return orderService.placeOrder(userId, order);
    }

    // CUSTOMER: Order history
    @GetMapping("/user/{userId}")
    public List<Order> getUserOrders(@PathVariable Long userId) {
        return orderService.getOrdersByUser(userId);
    }

    // ADMIN: View customer orders
    @GetMapping("/admin/{userId}")
    public List<Order> getOrdersByCustomer(@PathVariable Long userId) {
        return orderService.getOrdersByCustomer(userId);
    }
}
