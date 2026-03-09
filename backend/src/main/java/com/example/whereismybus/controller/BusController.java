package com.example.whereismybus.controller;

import com.example.whereismybus.dto.BusLocationDto;
import com.example.whereismybus.dto.LocationUpdateRequest;
import com.example.whereismybus.model.Bus;
import com.example.whereismybus.service.BusService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class BusController {

    private final BusService busService;

    @GetMapping("/buses")
    public List<Bus> getBuses() {
        return busService.getAllBuses();
    }

    @GetMapping("/bus/{id}/location")
    public ResponseEntity<BusLocationDto> getBusLocation(@PathVariable("id") Long id) {
        return busService.getCurrentLocation(id)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping("/location/update")
    public ResponseEntity<BusLocationDto> updateLocation(@RequestBody LocationUpdateRequest request) {
        return busService.updateLocation(request)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.badRequest().build());
    }
}

