package com.company.messenger.auth.dto;

public record AuthResponse(
    String accessToken,
    String refreshToken,
    String role) {}
