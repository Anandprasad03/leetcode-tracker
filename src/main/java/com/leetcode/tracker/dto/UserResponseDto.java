package com.leetcode.tracker.dto;

import jakarta.persistence.Entity;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter

public class UserResponseDto {
    private String userName;
    private String email;
}
