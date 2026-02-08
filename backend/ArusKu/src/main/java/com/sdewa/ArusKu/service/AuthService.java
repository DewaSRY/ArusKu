package com.sdewa.ArusKu.service;

import com.sdewa.ArusKu.dto.request.LoginRequest;
import com.sdewa.ArusKu.dto.request.SignupRequest;
import com.sdewa.ArusKu.dto.response.JwtResponse;

public interface AuthService {
    JwtResponse login(LoginRequest loginRequest);

    JwtResponse signup(SignupRequest signupRequest);

    JwtResponse refreshToken(String refreshToken);

    void logout(Long userId);

}
