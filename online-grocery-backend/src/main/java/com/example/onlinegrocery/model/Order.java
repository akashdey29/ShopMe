// package com.example.onlinegrocery.model;
// import java.time.LocalDateTime;
// import java.util.List;

// import com.fasterxml.jackson.annotation.JsonManagedReference;

// import jakarta.persistence.CascadeType;
// import jakarta.persistence.Entity;
// import jakarta.persistence.GeneratedValue;
// import jakarta.persistence.GenerationType;
// import jakarta.persistence.Id;
// import jakarta.persistence.JoinColumn;
// import jakarta.persistence.ManyToOne;
// import jakarta.persistence.OneToMany;
// import jakarta.persistence.Table;

// @Entity
// @Table(name = "orders")
// public class Order {

//     @Id
//     @GeneratedValue(strategy = GenerationType.IDENTITY)
//     private Long id;

//     @ManyToOne
//     @JoinColumn(name = "user_id")
//     private User user;

//     private double totalAmount;

//     private String paymentMethod;

//     private LocalDateTime orderDate;

//     @OneToMany(mappedBy = "order", cascade = CascadeType.ALL)
// @JsonManagedReference
// private List<OrderItem> items;


//     public Order() {
//         this.orderDate = LocalDateTime.now();
//     }

//     // getters & setters
//     public Long getId() { return id; }
//     public User getUser() { return user; }
//     public double getTotalAmount() { return totalAmount; }
//     public String getPaymentMethod() { return paymentMethod; }
//     public LocalDateTime getOrderDate() { return orderDate; }
//     public List<OrderItem> getItems() { return items; }

//     public void setUser(User user) { this.user = user; }
//     public void setTotalAmount(double totalAmount) { this.totalAmount = totalAmount; }
//     public void setPaymentMethod(String paymentMethod) { this.paymentMethod = paymentMethod; }
//     public void setItems(List<OrderItem> items) { this.items = items; }
// }
package com.example.onlinegrocery.model;

import java.time.LocalDateTime;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonManagedReference;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;

@Entity
@Table(name = "orders")
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    private double totalAmount;

    private String paymentMethod;

    private LocalDateTime orderDate;

    @OneToMany(
        mappedBy = "order",
        cascade = CascadeType.ALL,
        fetch = FetchType.EAGER
    )
    @JsonManagedReference
    private List<OrderItem> items;

    public Order() {
        this.orderDate = LocalDateTime.now();
    }

    // getters & setters
    public Long getId() { return id; }
    public User getUser() { return user; }
    public double getTotalAmount() { return totalAmount; }
    public String getPaymentMethod() { return paymentMethod; }
    public LocalDateTime getOrderDate() { return orderDate; }
    public List<OrderItem> getItems() { return items; }

    public void setUser(User user) { this.user = user; }
    public void setTotalAmount(double totalAmount) { this.totalAmount = totalAmount; }
    public void setPaymentMethod(String paymentMethod) { this.paymentMethod = paymentMethod; }
    public void setItems(List<OrderItem> items) { this.items = items; }
    public void setOrderDate(LocalDateTime orderDate) { this.orderDate = orderDate; }
}
