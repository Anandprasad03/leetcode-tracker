package com.leetcode.tracker.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class AuthResponseDto {

    private String userName;
    private String email;
    private String token;

    public AuthResponseDto(
            String userName,
            String email,
            String token) {

        this.userName = userName;
        this.email = email;
        this.token = token;
    }
}
