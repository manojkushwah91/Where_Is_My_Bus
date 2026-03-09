package com.example.whereismybus.repository;

import com.example.whereismybus.model.Ticket;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface TicketRepository extends JpaRepository<Ticket, Long> {

    List<Ticket> findByUserId(Long userId);

    Optional<Ticket> findByBusIdAndSeatNumber(Long busId, String seatNumber);
}

