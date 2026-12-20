package com.leetcode.tracker.service;

import com.leetcode.tracker.dto.SignupDto;
import com.leetcode.tracker.dto.UserRequestDto;
import com.leetcode.tracker.dto.UserResponseDto;
import com.leetcode.tracker.entity.User;
import com.leetcode.tracker.exception.DuplicateResourceException;
import com.leetcode.tracker.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public UserResponseDto createUser(SignupDto user) {
        User createdUser = mapToEntity(user);
        if(userExists(user.getEmail(),user.getUserName())){
            throw new DuplicateResourceException("Email already exists");
        }

        User userResp = userRepository.save(createdUser);
        return mapToDto(userResp);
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

    private boolean userExists(String email, String userName) {
        return (
                userRepository.existsByEmail(email) ||
                        userRepository.existsByUsername(userName)
        );
    }

    private UserResponseDto mapToDto(User user) {
        UserResponseDto userResponseDto = new UserResponseDto();
        userResponseDto.setEmail(user.getEmail());
        userResponseDto.setUserName(user.getUsername());
        return userResponseDto;
    }

}
