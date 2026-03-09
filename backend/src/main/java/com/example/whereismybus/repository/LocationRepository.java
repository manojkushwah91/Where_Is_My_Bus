package com.example.whereismybus.repository;

import com.example.whereismybus.model.Location;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface LocationRepository extends JpaRepository<Location, Long> {

    Optional<Location> findTopByBusIdOrderByTimestampDesc(Long busId);
}

