package com.example.whereismybus.repository;

import com.example.whereismybus.model.Bus;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BusRepository extends JpaRepository<Bus, Long> {
}

