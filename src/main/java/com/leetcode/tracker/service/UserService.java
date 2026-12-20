package com.leetcode.tracker.service;

import com.leetcode.tracker.dto.AuthResponseDto;
import com.leetcode.tracker.dto.LoginDto;
import com.leetcode.tracker.dto.SignupDto;
import com.leetcode.tracker.dto.UserResponseDto;
import com.leetcode.tracker.entity.User;
import com.leetcode.tracker.exception.DuplicateResourceException;
import com.leetcode.tracker.exception.IncorrectPasswordException;
import com.leetcode.tracker.exception.ResourceNotFoundException;
import com.leetcode.tracker.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public UserService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    public UserResponseDto createUser(SignupDto user) {
        User createdUser = mapToEntity(user);
        if (userRepository.existsByEmail(user.getEmail())) {
            throw new DuplicateResourceException("Email already exists");
        }

        if (userRepository.existsByUsername(user.getUserName())) {
            throw new DuplicateResourceException("Username already exists");
        }

        User userResp = userRepository.save(createdUser);
        return mapToDto(userResp);
    }

    public AuthResponseDto loginUser(LoginDto login) {

        User user = userRepository.findByUsername(login.getUsername());

        if (user == null) {
            throw new IncorrectPasswordException(
                    "Invalid username or password"
            );
        }

        if (!passwordEncoder.matches(
                login.getPassword(),
                user.getPassword())) {

            throw new IncorrectPasswordException(
                    "Invalid username or password"
            );
        }

        String token = jwtService.generateToken(user.getUsername());

        return new AuthResponseDto(
                user.getUsername(),
                user.getEmail(),
                token
        );
    }





    private User mapToEntity(SignupDto user) {
        User userEntity = new User();
        userEntity.setEmail(user.getEmail());
        userEntity.setPassword(
                passwordEncoder.encode(user.getPassword())
        );
        userEntity.setUsername(user.getUserName());
        return userEntity;
    }

    private UserResponseDto mapToDto(User user) {
        UserResponseDto userResponseDto = new UserResponseDto();
        userResponseDto.setEmail(user.getEmail());
        userResponseDto.setUserName(user.getUsername());
        return userResponseDto;
    }

}
