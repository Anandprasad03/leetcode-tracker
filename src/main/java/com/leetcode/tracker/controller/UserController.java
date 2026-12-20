package com.leetcode.tracker.controller;

import com.leetcode.tracker.dto.LoginDto;
import com.leetcode.tracker.dto.SignupDto;
import com.leetcode.tracker.dto.UserResponseDto;
import com.leetcode.tracker.entity.User;
import com.leetcode.tracker.service.UserService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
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
    public ResponseEntity<UserResponseDto> login(@Valid @RequestBody LoginDto login) {
        UserResponseDto user = userService.loginUser(login);
        return ResponseEntity
                .status(HttpStatus.OK)
                .body(user);
    }





}
