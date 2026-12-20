package com.leetcode.tracker.controller;

import com.leetcode.tracker.dto.SignupDto;
import com.leetcode.tracker.dto.UserResponseDto;
import com.leetcode.tracker.entity.User;
import com.leetcode.tracker.service.UserService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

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





}
