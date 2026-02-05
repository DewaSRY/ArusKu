package com.sdewa.ArusKu.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "Request object for user login")
public class LoginRequest {
    
    @Schema(description = "Username", example = "johndoe", required = true)
    @NotBlank(message = "Username is required")
    private String username;
    
    @Schema(description = "Password", example = "password123", required = true)
    @NotBlank(message = "Password is required")
    private String password;
}
