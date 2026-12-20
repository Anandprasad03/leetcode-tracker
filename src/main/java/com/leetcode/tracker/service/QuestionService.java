
package com.leetcode.tracker.service;

import com.leetcode.tracker.dto.QuestionDto;
import com.leetcode.tracker.entity.Problem;
import com.leetcode.tracker.entity.User;
import com.leetcode.tracker.entity.UserQuestion;
import com.leetcode.tracker.exception.DuplicateResourceException;
import com.leetcode.tracker.exception.ResourceNotFoundException;
import com.leetcode.tracker.repository.QuestionRepository;
import com.leetcode.tracker.repository.UserQuestionRepository;
import com.leetcode.tracker.repository.UserRepository;

import org.aspectj.weaver.patterns.TypePatternQuestions;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class QuestionService {

    private final QuestionRepository questionRepository;
    private final UserQuestionRepository userQuestionRepository;
    private final UserRepository userRepository;

    public QuestionService(
            QuestionRepository questionRepository,
            UserQuestionRepository userQuestionRepository,
            UserRepository userRepository) {

        this.questionRepository = questionRepository;
        this.userQuestionRepository = userQuestionRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public QuestionDto addQuestion(QuestionDto questionDto, String username) {

        // Find the logged-in user
        User user = userRepository.findByUsername(username);

        if (user == null) {
            throw new ResourceNotFoundException("User not found");
        }

        // Find existing problem or create a new one
        Problem problem = questionRepository
                .findByLeetcodeUrl(questionDto.getLeetcodeUrl())
                .orElseGet(() -> questionRepository.save(mapToProblem(questionDto)));

        // Check whether this user has already added this problem
        if (userQuestionRepository.existsByUserAndProblem(user, problem)) {
            throw new DuplicateResourceException(
                    "You have already added this question"
            );
        }

        // Create user-problem relationship
        UserQuestion userQuestion = new UserQuestion();
        userQuestion.setUser(user);
        userQuestion.setProblem(problem);

        userQuestionRepository.save(userQuestion);

        return questionDto;
    }

    public List<QuestionDto> getAllQuestions(String username) {

        User user = userRepository.findByUsername(username);

        if (user == null) {
            throw new ResourceNotFoundException("User not found");
        }

        List<UserQuestion> userQuestions =
                userQuestionRepository.findAllByUser(user);

        return userQuestions.stream()
                .map(userQuestion -> mapToDto(userQuestion.getProblem()))
                .toList();
    }

    private Problem mapToProblem(QuestionDto questionDto) {

        Problem problem = new Problem();

        problem.setTitle(questionDto.getTitle());
        problem.setDifficulty(questionDto.getDifficulty());
        problem.setTopic(questionDto.getTopic());
        problem.setLeetcodeUrl(questionDto.getLeetcodeUrl());

        return problem;
    }

    private QuestionDto mapToDto(Problem problem) {

        QuestionDto questionDto = new QuestionDto();

        questionDto.setTitle(problem.getTitle());
        questionDto.setDifficulty(problem.getDifficulty());
        questionDto.setTopic(problem.getTopic());
        questionDto.setLeetcodeUrl(problem.getLeetcodeUrl());

        return questionDto;
    }
}
