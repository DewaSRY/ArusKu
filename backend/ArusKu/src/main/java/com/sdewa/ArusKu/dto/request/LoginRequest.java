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
    
    @Schema(description = "email", example = "dev@example.com")
    @NotBlank(message = "email is required")
    private String email;
    
    @Schema(description = "Password", example = "Password123")
    @NotBlank(message = "Password is required")
    private String password;
}
