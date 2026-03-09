package com.example.whereismybus.service;

import com.example.whereismybus.dto.BusLocationDto;
import com.example.whereismybus.dto.LocationUpdateRequest;
import com.example.whereismybus.model.Bus;
import com.example.whereismybus.model.Location;
import com.example.whereismybus.repository.BusRepository;
import com.example.whereismybus.repository.LocationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class BusService {

    private final BusRepository busRepository;
    private final LocationRepository locationRepository;

    public List<Bus> getAllBuses() {
        return busRepository.findAll();
    }

    public Optional<BusLocationDto> getCurrentLocation(Long busId) {
        return locationRepository.findTopByBusIdOrderByTimestampDesc(busId)
                .map(this::toDto);
    }

    @Transactional
    public Optional<BusLocationDto> updateLocation(LocationUpdateRequest request) {
        return busRepository.findById(request.getBusId()).map(bus -> {
            Location location = new Location(
                    null,
                    bus,
                    request.getLatitude(),
                    request.getLongitude(),
                    LocalDateTime.now()
            );
            Location saved = locationRepository.save(location);
            return toDto(saved);
        });
    }

    private BusLocationDto toDto(Location location) {
        return new BusLocationDto(
                location.getLatitude(),
                location.getLongitude(),
                location.getTimestamp().toString()
        );
    }

    /**
     * Simple simulation that moves each bus slightly every 5 seconds.
     */
    @Scheduled(fixedRate = 5000)
    @Transactional
    public void simulateBusMovement() {
        List<Bus> buses = busRepository.findAll();
        double variation = 0.0005;

        for (Bus bus : buses) {
            Location last = locationRepository.findTopByBusIdOrderByTimestampDesc(bus.getId())
                    .orElseGet(() -> new Location(
                            null,
                            bus,
                            40.7150,
                            -74.0075,
                            LocalDateTime.now()
                    ));

            double newLat = last.getLatitude() + (Math.random() - 0.5) * variation;
            double newLng = last.getLongitude() + (Math.random() - 0.5) * variation;

            Location updated = new Location(
                    null,
                    bus,
                    newLat,
                    newLng,
                    LocalDateTime.now()
            );

            locationRepository.save(updated);
        }
    }
}

