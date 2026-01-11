package com.example.onlinegrocery.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.onlinegrocery.model.OrderItem;

public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {
}
