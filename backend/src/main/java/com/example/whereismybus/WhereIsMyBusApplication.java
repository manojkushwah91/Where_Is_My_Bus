package com.example.whereismybus;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.scheduling.annotation.EnableScheduling;

import com.example.whereismybus.model.Bus;
import com.example.whereismybus.model.Location;
import com.example.whereismybus.repository.BusRepository;
import com.example.whereismybus.repository.LocationRepository;
import org.springframework.boot.CommandLineRunner;

import java.time.LocalDateTime;

@SpringBootApplication
@EnableScheduling
public class WhereIsMyBusApplication {

    public static void main(String[] args) {
        SpringApplication.run(WhereIsMyBusApplication.class, args);
    }

    @Bean
    CommandLineRunner initData(BusRepository busRepository, LocationRepository locationRepository) {
        return args -> {
            if (busRepository.count() > 0) {
                return;
            }

            Bus bus1 = new Bus(null, "B-101", "Downtown - Airport");
            Bus bus2 = new Bus(null, "B-102", "Downtown - Airport");

            bus1 = busRepository.save(bus1);
            bus2 = busRepository.save(bus2);

            // Seed initial locations (roughly matching the mock data coordinates)
            Location l1 = new Location(
                    null,
                    bus1,
                    40.7150,
                    -74.0075,
                    LocalDateTime.now()
            );

            Location l2 = new Location(
                    null,
                    bus2,
                    40.7200,
                    -74.0120,
                    LocalDateTime.now()
            );

            locationRepository.save(l1);
            locationRepository.save(l2);
        };
    }
}

