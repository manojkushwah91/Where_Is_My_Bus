package com.example.whereismybus.service;

import com.example.whereismybus.dto.TicketRequest;
import com.example.whereismybus.dto.TicketResponse;
import com.example.whereismybus.model.Bus;
import com.example.whereismybus.model.Ticket;
import com.example.whereismybus.model.User;
import com.example.whereismybus.repository.BusRepository;
import com.example.whereismybus.repository.TicketRepository;
import com.example.whereismybus.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class TicketService {

    private final TicketRepository ticketRepository;
    private final UserRepository userRepository;
    private final BusRepository busRepository;

    @Transactional
    public TicketResponse bookTicket(Long userId, TicketRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        Bus bus = busRepository.findById(request.getBusId())
                .orElseThrow(() -> new IllegalArgumentException("Bus not found"));

        ticketRepository.findByBusIdAndSeatNumber(bus.getId(), request.getSeatNumber())
                .ifPresent(t -> {
                    throw new IllegalStateException("Seat is already booked");
                });

        Ticket ticket = new Ticket(
                null,
                user,
                bus,
                request.getSeatNumber(),
                request.getPrice(),
                LocalDateTime.now(),
                "BOOKED"
        );

        Ticket saved = ticketRepository.save(ticket);
        return toResponse(saved);
    }

    public List<TicketResponse> getMyTickets(Long userId) {
        return ticketRepository.findByUserId(userId)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    public Optional<TicketResponse> getTicket(Long id, Long userId) {
        return ticketRepository.findById(id)
                .filter(t -> t.getUser().getId().equals(userId))
                .map(this::toResponse);
    }

    @Transactional
    public Optional<TicketResponse> markPaid(Long id, Long userId) {
        return ticketRepository.findById(id)
                .filter(t -> t.getUser().getId().equals(userId))
                .map(ticket -> {
                    ticket.setStatus("PAID");
                    return toResponse(ticketRepository.save(ticket));
                });
    }

    private TicketResponse toResponse(Ticket ticket) {
        return new TicketResponse(
                ticket.getId(),
                ticket.getBus().getId(),
                ticket.getBus().getBusNumber(),
                ticket.getBus().getRouteName(),
                ticket.getSeatNumber(),
                ticket.getPrice(),
                ticket.getBookingTime(),
                ticket.getStatus()
        );
    }
}

