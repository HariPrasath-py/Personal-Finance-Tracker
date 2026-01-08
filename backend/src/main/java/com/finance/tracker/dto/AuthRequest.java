package com.finance.tracker.dto;

import lombok.Data;

@Data
public class AuthRequest {
    private String username;
    private String password;
    private String email; // Optional for login, required for register
}
