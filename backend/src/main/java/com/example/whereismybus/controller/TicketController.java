package com.example.whereismybus.controller;

import com.example.whereismybus.dto.TicketRequest;
import com.example.whereismybus.dto.TicketResponse;
import com.example.whereismybus.security.JwtService;
import com.example.whereismybus.service.TicketService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/tickets")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class TicketController {

    private final TicketService ticketService;
    private final JwtService jwtService;

    private Long getUserIdFromHeader(String authHeader) {
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return null;
        }
        String token = authHeader.substring(7);
        return jwtService.extractUserId(token);
    }

    @PostMapping("/book")
    public ResponseEntity<TicketResponse> bookTicket(
            @RequestHeader(name = "Authorization", required = false) String authHeader,
            @RequestBody TicketRequest request
    ) {
        Long userId = getUserIdFromHeader(authHeader);
        if (userId == null) {
            return ResponseEntity.status(401).build();
        }

        try {
            TicketResponse response = ticketService.bookTicket(userId, request);
            return ResponseEntity.ok(response);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().build();
        } catch (IllegalStateException e) {
            // seat unavailable
            return ResponseEntity.status(409).build();
        }
    }

    @GetMapping("/my")
    public ResponseEntity<List<TicketResponse>> getMyTickets(
            @RequestHeader(name = "Authorization", required = false) String authHeader
    ) {
        Long userId = getUserIdFromHeader(authHeader);
        if (userId == null) {
            return ResponseEntity.status(401).build();
        }

        List<TicketResponse> tickets = ticketService.getMyTickets(userId);
        return ResponseEntity.ok(tickets);
    }

    @GetMapping("/{id}")
    public ResponseEntity<TicketResponse> getTicketById(
            @RequestHeader(name = "Authorization", required = false) String authHeader,
            @PathVariable Long id
    ) {
        Long userId = getUserIdFromHeader(authHeader);
        if (userId == null) {
            return ResponseEntity.status(401).build();
        }

        Optional<TicketResponse> ticket = ticketService.getTicket(id, userId);
        return ticket.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping("/{id}/pay")
    public ResponseEntity<TicketResponse> payForTicket(
            @RequestHeader(name = "Authorization", required = false) String authHeader,
            @PathVariable Long id
    ) {
        Long userId = getUserIdFromHeader(authHeader);
        if (userId == null) {
            return ResponseEntity.status(401).build();
        }

        Optional<TicketResponse> ticket = ticketService.markPaid(id, userId);
        return ticket.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }
}

