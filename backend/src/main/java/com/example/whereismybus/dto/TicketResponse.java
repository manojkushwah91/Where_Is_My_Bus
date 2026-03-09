package com.example.whereismybus.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class TicketResponse {
    private Long id;
    private Long busId;
    private String busNumber;
    private String routeName;
    private String seatNumber;
    private BigDecimal price;
    private LocalDateTime bookingTime;
    private String status;
}

