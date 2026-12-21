package com.leetcode.tracker.service;

import com.leetcode.tracker.dto.*;
import com.leetcode.tracker.entity.Problem;
import com.leetcode.tracker.entity.User;
import com.leetcode.tracker.entity.UserQuestion;
import com.leetcode.tracker.exception.DuplicateResourceException;
import com.leetcode.tracker.exception.IncorrectPasswordException;
import com.leetcode.tracker.exception.ResourceNotFoundException;
import com.leetcode.tracker.repository.UserQuestionRepository;
import com.leetcode.tracker.repository.UserRepository;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final UserQuestionRepository userQuestionRepository;

    public UserService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService,
            UserQuestionRepository userQuestionRepository) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.userQuestionRepository = userQuestionRepository;
    }

    public UserResponseDto createUser(SignupDto user) {
        User createdUser = mapToEntity(user);
        if (userRepository.existsByEmail(user.getEmail())) {
            throw new DuplicateResourceException("Email already exists");
        }

        if (userRepository.existsByUsername(user.getUsername())) {
            throw new DuplicateResourceException("Username already exists");
        }

        User userResp = userRepository.save(createdUser);
        return mapToDto(userResp);
    }

    public AuthResponseDto loginUser(LoginDto login) {

        User user = userRepository.findByUsername(login.getUsername());

        if (user == null) {
            throw new IncorrectPasswordException(
                    "Invalid username"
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

    public StatsDto getStats(UserDetails userDetails) {
        User user = userRepository.findByUsername(userDetails.getUsername());
        List<UserQuestion> list = userQuestionRepository.findAllByUser(user);
        List<Problem> problems= new ArrayList<>();
        for (UserQuestion uq : list) {
            problems.add(uq.getProblem());
        }
        int total=0,easy=0,mid=0,hard=0;
        for (Problem p : problems) {
            total++;
            if(p.getDifficulty().equals("easy")) easy++;
            if(p.getDifficulty().equals("hard")) hard++;
            if(p.getDifficulty().equals("medium")) mid++;
        }
        StatsDto stats = new StatsDto();
        stats.setTotalQuestions(total);
        stats.setEasyQuestions(easy);
        stats.setHardQuestions(hard);
        stats.setMediumQuestions(mid);
        return stats;
    }



    private User mapToEntity(SignupDto user) {
        User userEntity = new User();
        userEntity.setEmail(user.getEmail());
        userEntity.setPassword(
                passwordEncoder.encode(user.getPassword())
        );
        userEntity.setUsername(user.getUsername());
        return userEntity;
    }

    private UserResponseDto mapToDto(User user) {
        UserResponseDto userResponseDto = new UserResponseDto();
        userResponseDto.setEmail(user.getEmail());
        userResponseDto.setUserName(user.getUsername());
        return userResponseDto;
    }

}
