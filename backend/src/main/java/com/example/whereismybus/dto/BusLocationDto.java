package com.example.whereismybus.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class BusLocationDto {
    private double latitude;
    private double longitude;
    private String timestamp;
}

