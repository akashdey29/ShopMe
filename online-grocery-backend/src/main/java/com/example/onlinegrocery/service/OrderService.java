package com.example.onlinegrocery.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.stereotype.Service;

import com.example.onlinegrocery.model.Order;
import com.example.onlinegrocery.model.OrderItem;
import com.example.onlinegrocery.model.Product;
import com.example.onlinegrocery.model.User;
import com.example.onlinegrocery.repository.OrderRepository;
import com.example.onlinegrocery.repository.ProductRepository;
import com.example.onlinegrocery.repository.UserRepository;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final UserRepository userRepository;
    private final ProductRepository productRepository;

    public OrderService(OrderRepository orderRepository,
                        UserRepository userRepository,
                        ProductRepository productRepository) {
        this.orderRepository = orderRepository;
        this.userRepository = userRepository;
        this.productRepository = productRepository;
    }

    // CUSTOMER: Place order
    public Order placeOrder(Long userId, Order order) {

    User user = userRepository.findById(userId)
            .orElseThrow(() -> new RuntimeException("User not found"));

    order.setUser(user);
    order.setOrderDate(LocalDateTime.now());

    double total = 0;

    for (OrderItem item : order.getItems()) {

        Product product = productRepository.findById(
                item.getProduct().getId()
        ).orElseThrow(() -> new RuntimeException("Product not found"));

        item.setProduct(product);
        item.setPrice(product.getPrice());
        item.setOrder(order);

        total += product.getPrice() * item.getQuantity();
    }

    order.setTotalAmount(total);

    return orderRepository.save(order);
}

    // public Order placeOrder(Long userId, Order order) {

    //     User user = userRepository.findById(userId)
    //             .orElseThrow(() -> new RuntimeException("User not found"));

    //     order.setUser(user);

    //     order.getItems().forEach(item -> {
    //         Product product = productRepository.findById(
    //                 item.getProduct().getId()
    //         ).orElseThrow(() -> new RuntimeException("Product not found"));

    //         item.setProduct(product);
    //         item.setPrice(product.getPrice());
    //         item.setOrder(order);
    //     });

    //     return orderRepository.save(order);
    // }

    // CUSTOMER: Order history
    public List<Order> getOrdersByUser(Long userId) {
        return orderRepository.findByUser_Id(userId);
    }

    // ADMIN: All orders of a customer
    public List<Order> getOrdersByCustomer(Long userId) {
        return orderRepository.findByUser_Id(userId);
    }
}
