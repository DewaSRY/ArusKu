package com.sdewa.ArusKu.controller;

import com.sdewa.ArusKu.dto.request.LoginRequest;
import com.sdewa.ArusKu.dto.request.RefreshTokenRequest;
import com.sdewa.ArusKu.dto.request.SignupRequest;
import com.sdewa.ArusKu.dto.response.JwtResponse;
import com.sdewa.ArusKu.dto.response.MessageResponse;
import com.sdewa.ArusKu.entity.User;
import com.sdewa.ArusKu.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {
    
    private final AuthService authService;
    
    @PostMapping("/signup")
    public ResponseEntity<?> registerUser(@Valid @RequestBody SignupRequest signupRequest) {
        try {
            User user = authService.signup(signupRequest);
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(MessageResponse.of("User registered successfully!"));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(MessageResponse.of(e.getMessage()));
        }
    }
    
    @PostMapping("/login")
    public ResponseEntity<?> authenticateUser(@Valid @RequestBody LoginRequest loginRequest) {
        try {
            JwtResponse jwtResponse = authService.login(loginRequest);
            return ResponseEntity.ok(jwtResponse);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(MessageResponse.of("Invalid username or password"));
        }
    }
    
    @PostMapping("/refresh")
    public ResponseEntity<?> refreshToken(@Valid @RequestBody RefreshTokenRequest request) {
        try {
            JwtResponse jwtResponse = authService.refreshToken(request.getRefreshToken());
            return ResponseEntity.ok(jwtResponse);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(MessageResponse.of(e.getMessage()));
        }
    }
    
    @PostMapping("/logout")
    public ResponseEntity<?> logoutUser(Authentication authentication) {
        if (authentication != null && authentication.getPrincipal() instanceof User user) {
            authService.logout(user.getId());
            return ResponseEntity.ok(MessageResponse.of("Logged out successfully!"));
        }
        return ResponseEntity.badRequest()
                .body(MessageResponse.of("User not authenticated"));
    }
}
