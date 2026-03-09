package com.example.whereismybus.dto;

import lombok.Data;

@Data
public class LocationUpdateRequest {
    private Long busId;
    private double latitude;
    private double longitude;
}

