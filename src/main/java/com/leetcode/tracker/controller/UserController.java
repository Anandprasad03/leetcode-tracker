package com.leetcode.tracker.controller;

import com.leetcode.tracker.dto.*;
import com.leetcode.tracker.entity.User;
import com.leetcode.tracker.service.UserService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/users/signup")
    public ResponseEntity<UserResponseDto> createUser(@Valid @RequestBody SignupDto user) {
        UserResponseDto newUser = userService.createUser(user);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(newUser);
    }


    @PostMapping("/users/login")
    public ResponseEntity<AuthResponseDto> loginUser(
            @Valid @RequestBody LoginDto login) {

        AuthResponseDto response = userService.loginUser(login);

        return ResponseEntity.ok(response);
    }

    @GetMapping("/users/me")
    public ResponseEntity<String> getCurrentUser(
            @AuthenticationPrincipal UserDetails user) {

        return ResponseEntity.ok(user.getUsername());
    }

    @GetMapping("/dashboard/stats")
    public ResponseEntity<StatsDto> getDashboardStats(
            @AuthenticationPrincipal UserDetails user
    ){
        StatsDto stats = userService.getStats(user);
        return ResponseEntity.ok(stats);
    }

}
